"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";
import { MehakvaBottle } from "./MehakvaBottle";
import { MistParticles } from "./MistParticles";

interface SceneContentProps {
  preloaderSpray: boolean;
  preloaderProgress: number;
  scrollStateRef: React.MutableRefObject<{
    activeSection: "hero" | "story" | "other" | "tunnel" | "composition" | "spaces" | "footer";
    storyProgress: number;
    tunnelProgress: number;
    compositionProgress: number;
    ambientSpray: boolean;
  }>;
}

/**
 * Helper to convert screen-space pixel rect center + height into 3D world coords
 * on plane z = 0 for a PerspectiveCamera looking at origin.
 */
function screenToWorld(
  px: number,
  py: number,
  viewportW: number,
  viewportH: number,
  camera: THREE.PerspectiveCamera,
  targetZ = 0
) {
  const ndcX = (px / viewportW) * 2 - 1;
  const ndcY = -(py / viewportH) * 2 + 1;
  const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
  const dir = vec.sub(camera.position).normalize();
  const dist = (targetZ - camera.position.z) / dir.z;
  return camera.position.clone().add(dir.multiplyScalar(dist));
}

function CarouselBottles() {
  const { camera, size, pointer } = useThree();
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const smoothOffset = useRef(0);
  const routeMode = useShowcaseStore((s) => s.routeMode);
  const preloaderDone = useShowcaseStore((s) => s.preloaderDone);
  const isTransitioning = useShowcaseStore((s) => s.isTransitioning);
  const activeSlug = useShowcaseStore((s) => s.activeSlug);
  const transitionProg = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { targetCarouselIndex, setCarouselIndex } = useShowcaseStore.getState();

    // Smoothly approach targetCarouselIndex with gentle momentum
    smoothOffset.current += (targetCarouselIndex - smoothOffset.current) * Math.min(1, dt * 6.5);
    setCarouselIndex(smoothOffset.current);

    if (isTransitioning) {
      transitionProg.current = Math.min(1, transitionProg.current + dt * 1.9);
    } else {
      transitionProg.current = Math.max(0, transitionProg.current - dt * 2.5);
    }

    const visibleOnHome = routeMode === "home" && preloaderDone;
    const isMobile = size.width < 768;
    const isTablet = size.width < 1100;
    const spacing = isMobile ? 2.15 : isTablet ? 2.65 : 3.35;
    const rise = isMobile ? 0.35 : isTablet ? 0.58 : 0.85;
    const cam = camera as THREE.PerspectiveCamera;
    const scaleBase = isMobile ? 0.72 : isTablet ? 0.82 : 0.96;

    PRODUCTS.forEach((p, i) => {
      const grp = groupRefs.current[i];
      if (!grp) return;

      if (!visibleOnHome && !(isTransitioning && p.slug === activeSlug)) {
        grp.visible = false;
        return;
      }

      grp.visible = true;
      const d = i - smoothOffset.current;
      const absD = Math.abs(d);

      // Diagonal arc: bottom-left -> top-right (ÉCORCE signature geometry)
      const bow = -Math.pow(d, 2) * 0.14;
      let tx = d * spacing + pointer.x * 0.16;
      let ty = d * rise + bow + 0.08 + Math.sin(t * 1.4 + i * 1.2) * 0.04 + pointer.y * 0.08;
      let tz = -absD * 1.25;
      let sc = Math.max(0.46, scaleBase * (1 - absD * 0.19));
      let ry = -0.22 - d * 0.24 + pointer.x * 0.16;
      let rz = -d * 0.055;
      let rx = 0.04 + pointer.y * 0.06;

      // Transition hand-off: chosen bottle centers; others fall away
      if (isTransitioning) {
        const ease = 1 - Math.pow(1 - transitionProg.current, 3);
        if (p.slug === activeSlug) {
          const heroPos = screenToWorld(size.width * 0.5, size.height * 0.56, size.width, size.height, cam, 0);
          tx = THREE.MathUtils.lerp(tx, heroPos.x, ease);
          ty = THREE.MathUtils.lerp(ty, heroPos.y, ease);
          tz = THREE.MathUtils.lerp(tz, 0.35, ease);
          sc = THREE.MathUtils.lerp(sc, isMobile ? 0.92 : 1.18, ease);
          ry = THREE.MathUtils.lerp(ry, -0.18, ease);
          rz = THREE.MathUtils.lerp(rz, 0, ease);
        } else {
          ty -= ease * 4.5;
          tz -= ease * 3.0;
          sc *= 1 - ease * 0.45;
          rz += (d > 0 ? 1 : -1) * ease * 0.55;
        }
      }

      grp.position.set(tx, ty, tz);
      grp.scale.setScalar(sc);
      grp.rotation.set(rx, ry, rz);
    });
  });

  return (
    <group>
      {PRODUCTS.map((product, i) => (
        <group
          key={product.slug}
          ref={(el) => {
            groupRefs.current[i] = el;
          }}
        >
          <MehakvaBottle product={product} />
        </group>
      ))}
    </group>
  );
}

function ProductHeroBottle({
  scrollStateRef,
}: {
  scrollStateRef: SceneContentProps["scrollStateRef"];
}) {
  const { camera, size, pointer } = useThree();
  const routeMode = useShowcaseStore((s) => s.routeMode);
  const activeSlug = useShowcaseStore((s) => s.activeSlug);
  const preloaderDone = useShowcaseStore((s) => s.preloaderDone);
  const isTransitioning = useShowcaseStore((s) => s.isTransitioning);
  const product = useMemo(() => getProductBySlug(activeSlug), [activeSlug]);

  const groupRef = useRef<THREE.Group>(null);
  const smoothPos = useRef(new THREE.Vector3(0, -0.15, 0));
  const smoothScale = useRef(1.1);
  const smoothRot = useRef(new THREE.Euler(0.03, -0.18, 0));

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;

    const show = routeMode === "product" && preloaderDone && !isTransitioning;
    grp.visible = show;
    if (!show) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const cam = camera as THREE.PerspectiveCamera;
    const {
      activeSection,
      storyProgress,
      tunnelProgress,
      compositionProgress,
      ambientSpray,
    } = scrollStateRef.current;

    const isMobile = size.width < 768;

    // Default target: Hero plinth
    let targetScreenX = size.width * 0.5;
    let targetScreenY = size.height * 0.56;
    let targetHeightWorld = isMobile ? 0.92 : 1.18;
    let targetZ = 0.25;
    let rx = 0.03 + pointer.y * 0.05;
    let ry = -0.18 + Math.sin(t * 0.8) * 0.08 + pointer.x * 0.22;
    let rz = Math.sin(t * 0.55) * 0.015;

    // Measure actual DOM placeholder slot if present for frame-locked alignment
    const slotSelector =
      activeSection === "hero"
        ? '[data-bottle-slot="hero"]'
        : activeSection === "story"
        ? '[data-bottle-slot="story"]'
        : activeSection === "tunnel"
        ? '[data-bottle-slot="tunnel"]'
        : activeSection === "composition"
        ? '[data-bottle-slot="composition"]'
        : null;

    if (slotSelector) {
      const el = document.querySelector(slotSelector);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 10 && rect.height > 10) {
          targetScreenX = rect.left + rect.width / 2;
          // Shift down slightly inside slot so top trigger nozzle clears the fixed header cleanly
          const minCenterY = Math.max(255, size.height * 0.36);
          targetScreenY = Math.max(minCenterY, rect.top + rect.height / 2 + 12);
          const vHeightAtZ =
            2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * (cam.position.z - targetZ);
          const worldPerPx = vHeightAtZ / size.height;
          const maxCap = activeSection === "hero" ? 0.98 : 0.84;
          targetHeightWorld = Math.max(0.45, Math.min(maxCap, (rect.height * worldPerPx) / 3.25));
        }
      }
    }

    if (activeSection === "story") {
      // Full 360 showcase rotation on scroll!
      ry = -0.2 + storyProgress * Math.PI * 2 + Math.sin(t * 0.9) * 0.05;
      rx = 0.05 + Math.sin(storyProgress * Math.PI) * 0.1;
      rz = Math.sin(storyProgress * Math.PI * 2) * 0.06;
    } else if (activeSection === "other") {
      // Hide slightly behind/away cleanly during Other Variants arc so cards stay crisp
      targetScreenY = size.height * -0.45;
      targetHeightWorld = 0.5;
    } else if (activeSection === "tunnel") {
      // Dynamic fly-through orientation inside 3D word tunnel
      ry = -0.15 + tunnelProgress * Math.PI * 1.3 + pointer.x * 0.25;
      rx = 0.08 + Math.sin(tunnelProgress * Math.PI) * 0.18;
      rz = Math.sin(tunnelProgress * Math.PI * 2) * 0.12;
      targetZ = 0.45 + Math.sin(tunnelProgress * Math.PI) * 0.25;
    } else if (activeSection === "composition") {
      // Centered calmly inside the rotating circular note ring
      ry = -0.18 + compositionProgress * Math.PI * 0.85 + Math.sin(t * 0.7) * 0.12 + pointer.x * 0.18;
      rx = 0.02 + pointer.y * 0.04;
      rz = 0;
    } else if (activeSection === "spaces" || activeSection === "footer") {
      // Gracefully tuck off-screen so campaign arc & footer orb have full stage
      targetScreenY = size.height * 1.45;
      targetHeightWorld = 0.65;
    }

    const worldPos = screenToWorld(targetScreenX, targetScreenY, size.width, size.height, cam, targetZ);

    smoothPos.current.lerp(worldPos, Math.min(1, dt * 8.5));
    smoothScale.current = THREE.MathUtils.lerp(
      smoothScale.current,
      targetHeightWorld,
      Math.min(1, dt * 8.5)
    );
    smoothRot.current.x = THREE.MathUtils.lerp(smoothRot.current.x, rx, Math.min(1, dt * 7));
    smoothRot.current.y = THREE.MathUtils.lerp(smoothRot.current.y, ry, Math.min(1, dt * 7));
    smoothRot.current.z = THREE.MathUtils.lerp(smoothRot.current.z, rz, Math.min(1, dt * 7));

    grp.position.copy(smoothPos.current);
    grp.scale.setScalar(smoothScale.current);
    grp.rotation.copy(smoothRot.current);

    void ambientSpray;
  });

  return (
    <group ref={groupRef}>
      <MehakvaBottle product={product} sprayAmount={scrollStateRef.current.ambientSpray ? 0.8 : 0} />
      <MistParticles active={scrollStateRef.current.ambientSpray} color="#ffffff" count={90} />
    </group>
  );
}

function PreloaderBottle({
  spraying,
  progress,
}: {
  spraying: boolean;
  progress: number;
}) {
  const { pointer, size } = useThree();
  const grpRef = useRef<THREE.Group>(null);
  const preloaderDone = useShowcaseStore((s) => s.preloaderDone);

  useFrame((state, delta) => {
    const grp = grpRef.current;
    if (!grp) return;
    grp.visible = !preloaderDone;
    if (preloaderDone) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const isMobile = size.width < 768;

    const tx = pointer.x * (isMobile ? 0.35 : 0.72) - 0.12;
    const ty = pointer.y * (isMobile ? 0.25 : 0.45) - 0.05 + Math.sin(t * 1.6) * 0.04;
    const sc = (isMobile ? 0.88 : 1.05) + progress * 0.12;

    grp.position.x = THREE.MathUtils.lerp(grp.position.x, tx, Math.min(1, dt * 6));
    grp.position.y = THREE.MathUtils.lerp(grp.position.y, ty, Math.min(1, dt * 6));
    grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, sc, Math.min(1, dt * 7)));
    grp.rotation.y = THREE.MathUtils.lerp(
      grp.rotation.y,
      -0.24 + pointer.x * 0.22 + (spraying ? -0.14 : 0),
      Math.min(1, dt * 6)
    );
    grp.rotation.z = THREE.MathUtils.lerp(
      grp.rotation.z,
      spraying ? -0.07 : -0.02 + Math.sin(t) * 0.02,
      Math.min(1, dt * 8)
    );
  });

  return (
    <group ref={grpRef}>
      <MehakvaBottle product={PRODUCTS[0]} sprayAmount={spraying ? 1 : 0} />
      <MistParticles active={spraying} color="#fff7eb" count={180} />
    </group>
  );
}

export function PersistentScene({
  preloaderSpray,
  preloaderProgress,
  scrollStateRef,
}: SceneContentProps) {
  const preloaderDone = useShowcaseStore((s) => s.preloaderDone);
  const routeMode = useShowcaseStore((s) => s.routeMode);

  // Subtle mobile DPR cap
  const dpr = useMemo<[number, number]>(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return [1, 1.5];
    }
    return [1, 2];
  }, []);

  useEffect(() => {
    // Warm up context cleanly
  }, []);

  if (routeMode === "catalog") {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 [&>div]:pointer-events-none [&_canvas]:pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
        style={{ pointerEvents: "none" }}
        camera={{ position: [0, 0.15, 7.2], fov: 36, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <ambientLight intensity={0.85} color="#fff8ef" />
        <directionalLight position={[5, 7, 6]} intensity={2.2} color="#fff6e8" />
        <directionalLight position={[-6, 3, 4]} intensity={1.0} color="#eef6ff" />
        <pointLight position={[0, -3, 3]} intensity={0.75} color="#f5e1bf" />

        {/* Zero-network procedural studio HDRI */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.6}
            position={[6, 5, 5]}
            rotation={[0, -0.7, 0]}
            scale={[6, 10, 1]}
            color="#fff9ef"
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[-6, 3, 4]}
            rotation={[0, 0.7, 0]}
            scale={[5, 10, 1]}
            color="#e8f3ff"
          />
          <Lightformer
            form="ring"
            intensity={1.4}
            position={[0, 8, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={10}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            position={[0, -5, 3]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[14, 14, 1]}
            color="#e9dcc8"
          />
        </Environment>

        {!preloaderDone ? (
          <PreloaderBottle spraying={preloaderSpray} progress={preloaderProgress} />
        ) : null}

        <CarouselBottles />
        <ProductHeroBottle scrollStateRef={scrollStateRef} />

        {preloaderDone && routeMode === "home" ? (
          <ContactShadows
            position={[0, -1.75, 0]}
            opacity={0.22}
            scale={12}
            blur={2.8}
            far={5}
            color="#2b1b12"
          />
        ) : null}
      </Canvas>
    </div>
  );
}
