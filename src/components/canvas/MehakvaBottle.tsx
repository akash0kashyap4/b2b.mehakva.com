"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { AirFreshenerProduct } from "@/data/products";
import { getMehakvaLabelTexture } from "@/lib/labelTexture";

interface MehakvaBottleProps {
  product: AirFreshenerProduct;
  sprayAmount?: number; // 0..1 pulls the trigger slightly
  showShadow?: boolean;
}

/**
 * Shared procedural geometries so all bottles reuse GPU buffers cleanly.
 */
let sharedGeoms: {
  bottleOuter: THREE.LatheGeometry;
  liquidCore: THREE.LatheGeometry;
  bottleBaseGlass: THREE.LatheGeometry;
  dipTube: THREE.TubeGeometry;
  shroud: THREE.ExtrudeGeometry;
  trigger: THREE.ExtrudeGeometry;
  collar: THREE.CylinderGeometry;
  collarRib: THREE.TorusGeometry;
  labelArc: THREE.CylinderGeometry;
} | null = null;

function getSharedGeometries() {
  if (sharedGeoms) return sharedGeoms;

  // 1. Outer rounded-shoulder apothecary 300ML bottle profile
  const outerPts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.32),
    new THREE.Vector2(0.51, -1.32),
    new THREE.Vector2(0.59, -1.27),
    new THREE.Vector2(0.625, -1.18),
    new THREE.Vector2(0.595, -1.10), // subtle heel indentation like real MEHAKVA bottle
    new THREE.Vector2(0.625, -0.96),
    new THREE.Vector2(0.625, 0.02),
    // Smooth dome shoulder
    new THREE.Vector2(0.612, 0.14),
    new THREE.Vector2(0.57, 0.25),
    new THREE.Vector2(0.495, 0.35),
    new THREE.Vector2(0.39, 0.43),
    new THREE.Vector2(0.27, 0.49),
    new THREE.Vector2(0.20, 0.54),
    new THREE.Vector2(0.195, 0.68),
    new THREE.Vector2(0.165, 0.68),
  ];
  const bottleOuter = new THREE.LatheGeometry(outerPts, 56);
  bottleOuter.computeVertexNormals();

  // 2. Colored liquid core inside bottle
  const liqPts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.19),
    new THREE.Vector2(0.49, -1.19),
    new THREE.Vector2(0.555, -1.13),
    new THREE.Vector2(0.578, -0.98),
    new THREE.Vector2(0.578, 0.04),
    new THREE.Vector2(0.562, 0.14),
    new THREE.Vector2(0.525, 0.22),
    new THREE.Vector2(0.44, 0.28), // gentle liquid fill line shoulder
    new THREE.Vector2(0.0, 0.265), // slight meniscus dip
  ];
  const liquidCore = new THREE.LatheGeometry(liqPts, 48);
  liquidCore.computeVertexNormals();

  // 3. Thick glass base lens highlight
  const basePts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.315),
    new THREE.Vector2(0.48, -1.315),
    new THREE.Vector2(0.57, -1.24),
    new THREE.Vector2(0.55, -1.19),
    new THREE.Vector2(0.0, -1.20),
  ];
  const bottleBaseGlass = new THREE.LatheGeometry(basePts, 40);
  bottleBaseGlass.computeVertexNormals();

  // 4. Gently curved internal dip tube
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.65, 0),
    new THREE.Vector3(0, -0.3, 0),
    new THREE.Vector3(-0.04, -0.82, 0.01),
    new THREE.Vector3(-0.22, -1.12, 0.02),
    new THREE.Vector3(-0.46, -1.21, 0.03),
  ]);
  const dipTube = new THREE.TubeGeometry(curve, 24, 0.024, 10, false);

  // 5. Transparent pistol trigger shroud housing (profile in X-Y plane)
  const shroudShape = new THREE.Shape();
  shroudShape.moveTo(-0.24, 0.96);
  shroudShape.quadraticCurveTo(-0.26, 1.38, -0.02, 1.56);
  shroudShape.quadraticCurveTo(0.24, 1.66, 0.42, 1.52);
  shroudShape.lineTo(0.46, 1.34);
  shroudShape.quadraticCurveTo(0.28, 1.40, 0.16, 1.34);
  shroudShape.lineTo(0.14, 0.95);
  shroudShape.lineTo(-0.24, 0.96);

  const shroud = new THREE.ExtrudeGeometry(shroudShape, {
    depth: 0.17,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 20,
  });
  shroud.translate(0, 0, -0.085);
  shroud.computeVertexNormals();

  // 6. Sculpted curved finger trigger lever (origin near pivot point for clean squeeze rotation!)
  const trigShape = new THREE.Shape();
  trigShape.moveTo(-0.05, 0.06);
  trigShape.quadraticCurveTo(0.18, 0.02, 0.34, -0.22);
  trigShape.quadraticCurveTo(0.49, -0.47, 0.67, -0.68);
  trigShape.quadraticCurveTo(0.71, -0.74, 0.64, -0.76);
  trigShape.quadraticCurveTo(0.50, -0.71, 0.37, -0.52);
  trigShape.quadraticCurveTo(0.24, -0.34, 0.11, -0.17);
  trigShape.quadraticCurveTo(0.02, -0.06, -0.05, -0.04);
  trigShape.closePath();

  const trigger = new THREE.ExtrudeGeometry(trigShape, {
    depth: 0.095,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 20,
  });
  trigger.translate(0, 0, -0.0475);
  trigger.computeVertexNormals();

  // 7. Screw collar & ribs
  const collar = new THREE.CylinderGeometry(0.245, 0.255, 0.30, 36);
  const collarRib = new THREE.TorusGeometry(0.252, 0.012, 10, 36);

  // 8. Front metallic gold label curved cleanly around bottle wall
  // CylinderGeometry thetaStart/thetaLength centered on +Z (theta=0 is +Z in Three.js)
  const labelArc = new THREE.CylinderGeometry(
    0.631,
    0.631,
    0.92,
    40,
    1,
    true,
    -Math.PI * 0.29,
    Math.PI * 0.58
  );

  sharedGeoms = {
    bottleOuter,
    liquidCore,
    bottleBaseGlass,
    dipTube,
    shroud,
    trigger,
    collar,
    collarRib,
    labelArc,
  };
  return sharedGeoms;
}

export function MehakvaBottle({
  product,
  sprayAmount = 0,
  showShadow = true,
}: MehakvaBottleProps) {
  const geoms = useMemo(() => getSharedGeometries(), []);
  const labelTexture = useMemo(() => getMehakvaLabelTexture(product), [product]);
  const triggerRef = useRef<THREE.Group>(null);
  const currentSpray = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    currentSpray.current += (sprayAmount - currentSpray.current) * Math.min(1, dt * 12);
    if (triggerRef.current) {
      // Squeeze trigger inward toward the neck when spraying
      triggerRef.current.rotation.z = -currentSpray.current * 0.32;
    }
  });

  return (
    <group name={`mehakva-bottle-${product.slug}`}>
      {/* Colored Air Freshener Liquid Core */}
      <mesh geometry={geoms.liquidCore} renderOrder={1}>
        <meshPhysicalMaterial
          color={product.mood.liquid}
          emissive={product.mood.liquidDeep}
          emissiveIntensity={0.14}
          roughness={0.12}
          metalness={0.02}
          clearcoat={0.85}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.86}
          envMapIntensity={1.25}
        />
      </mesh>

      {/* Internal subtle dip tube visible through colored liquid */}
      <mesh geometry={geoms.dipTube} renderOrder={2}>
        <meshPhysicalMaterial
          color="#f4f8fc"
          roughness={0.18}
          metalness={0.0}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Outer clear apothecary glass/PET shell */}
      <mesh geometry={geoms.bottleOuter} renderOrder={3} castShadow={showShadow}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.07}
          metalness={0.04}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          reflectivity={1.0}
          transparent
          opacity={0.28}
          envMapIntensity={1.75}
          depthWrite={false}
        />
      </mesh>

      {/* Heavy tinted bottom glass rim */}
      <mesh geometry={geoms.bottleBaseGlass} renderOrder={2}>
        <meshPhysicalMaterial
          color={product.mood.liquidDeep}
          roughness={0.09}
          metalness={0.06}
          transparent
          opacity={0.34}
          clearcoat={1}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Liquid surface meniscus specular ring */}
      <mesh position={[0, 0.255, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
        <ringGeometry args={[0.42, 0.565, 48]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.28}
          roughness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Curving Brushed Metallic Gold MEHAKVA Label */}
      <mesh geometry={geoms.labelArc} position={[0, -0.52, 0]} renderOrder={4}>
        <meshStandardMaterial
          map={labelTexture}
          transparent
          alphaTest={0.05}
          metalness={0.62}
          roughness={0.30}
          envMapIntensity={1.15}
        />
      </mesh>

      {/* Trigger Spray Assembly */}
      <group position={[0, 0, 0]} renderOrder={5}>
        {/* Ribbed Screw Collar */}
        <mesh geometry={geoms.collar} position={[0, 0.67, 0]}>
          <meshPhysicalMaterial
            color="#eef3f7"
            roughness={0.14}
            metalness={0.05}
            clearcoat={0.95}
            transparent
            opacity={0.78}
            envMapIntensity={1.4}
          />
        </mesh>
        {[-0.08, -0.02, 0.04, 0.1].map((dy, i) => (
          <mesh
            key={i}
            geometry={geoms.collarRib}
            position={[0, 0.67 + dy, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshPhysicalMaterial
              color="#f8fbff"
              roughness={0.16}
              transparent
              opacity={0.68}
            />
          </mesh>
        ))}

        {/* Vertical Inner Valve Stem */}
        <mesh position={[0, 0.96, 0]}>
          <cylinderGeometry args={[0.145, 0.17, 0.36, 28]} />
          <meshPhysicalMaterial
            color="#eef4f8"
            roughness={0.16}
            metalness={0.04}
            clearcoat={0.85}
            transparent
            opacity={0.76}
          />
        </mesh>

        {/* Internal white pump piston core (signature transparent sprayer detail) */}
        <mesh position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.075, 0.075, 0.72, 20]} />
          <meshStandardMaterial color="#e8eef3" roughness={0.35} transparent opacity={0.82} />
        </mesh>

        {/* Sculpted Transparent Shroud Housing */}
        <mesh geometry={geoms.shroud}>
          <meshPhysicalMaterial
            color="#f5f9fc"
            roughness={0.08}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.68}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Forward Spray Nozzle Barrel & Mist Tip */}
        <mesh position={[0.45, 1.41, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.068, 0.075, 0.24, 24]} />
          <meshPhysicalMaterial
            color="#f2f6fa"
            roughness={0.12}
            clearcoat={1}
            transparent
            opacity={0.84}
          />
        </mesh>
        {/* Tiny recessed nozzle aperture dot */}
        <mesh position={[0.573, 1.41, 0]} rotation={[0, Math.PI / 2, 0]}>
          <circleGeometry args={[0.022, 16]} />
          <meshStandardMaterial color="#9bb0bf" roughness={0.4} />
        </mesh>

        {/* Rear Hinge Boss & Lock Tab */}
        <mesh position={[-0.14, 1.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.25, 20]} />
          <meshPhysicalMaterial color="#eef4f9" roughness={0.16} transparent opacity={0.78} />
        </mesh>
        <mesh position={[0.05, 0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.27, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.28} />
        </mesh>

        {/* Animated Curved Trigger Lever */}
        <group ref={triggerRef} position={[0.10, 1.38, 0]}>
          <mesh geometry={geoms.trigger}>
            <meshPhysicalMaterial
              color="#f5faff"
              roughness={0.07}
              metalness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.04}
              transparent
              opacity={0.72}
              envMapIntensity={1.7}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
