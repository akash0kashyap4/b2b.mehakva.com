"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MistParticlesProps {
  active: boolean;
  origin?: [number, number, number];
  color?: string;
  count?: number;
}

export function MistParticles({
  active,
  origin = [0.6, 1.41, 0],
  color = "#fff8ee",
  count = 160,
}: MistParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities, lifetimes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const life = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = origin[0];
      pos[i * 3 + 1] = origin[1];
      pos[i * 3 + 2] = origin[2];
      life[i] = Math.random();
    }
    return { positions: pos, velocities: vel, lifetimes: life };
  }, [count, origin[0], origin[1], origin[2]]);

  const spriteTex = useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,0.95)");
    g.addColorStop(0.35, "rgba(255,252,244,0.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const t = new THREE.CanvasTexture(canvas);
    return t;
  }, []);

  useFrame((_, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const dt = Math.min(delta, 0.05);
    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < count; i++) {
      lifetimes[i] -= dt * (active ? 0.95 : 1.7);
      if (lifetimes[i] <= 0) {
        if (active) {
          lifetimes[i] = 0.55 + Math.random() * 0.75;
          posAttr.setXYZ(i, origin[0], origin[1], origin[2]);
          const spread = 0.95;
          velocities[i * 3] = 2.6 + Math.random() * 3.8;
          velocities[i * 3 + 1] = (Math.random() - 0.35) * spread * 1.9;
          velocities[i * 3 + 2] = (Math.random() - 0.5) * spread * 1.8;
        } else {
          posAttr.setXYZ(i, 999, 999, 999);
          continue;
        }
      }

      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);

      // Soft drag & upward thermal drift like real fine room mist
      velocities[i * 3] *= 1 - dt * 1.35;
      velocities[i * 3 + 1] += dt * 0.32;
      velocities[i * 3 + 1] *= 1 - dt * 0.8;
      velocities[i * 3 + 2] *= 1 - dt * 1.1;

      posAttr.setXYZ(
        i,
        x + velocities[i * 3] * dt,
        y + velocities[i * 3 + 1] * dt,
        z + velocities[i * 3 + 2] * dt
      );
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false} renderOrder={10}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={spriteTex}
        color={color}
        size={0.55}
        sizeAttenuation
        transparent
        opacity={active ? 0.58 : 0.16}
        depthWrite={false}
      />
    </points>
  );
}
