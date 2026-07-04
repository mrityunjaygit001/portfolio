"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

const COLORS = ["#22d3ee", "#38bdf8", "#3b82f6", "#818cf8", "#7dd3fc", "#64748b"];
const SPREAD_Y = 26; // vertical world-space the shapes occupy; scrolled through over the page

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type ShapeDef = {
  type: number;
  pos: [number, number, number];
  scale: number;
  speed: number;
  color: string;
};

function ShapeMesh({ def }: { def: ShapeDef }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.x = t * def.speed * 0.4;
    ref.current.rotation.y = t * def.speed;
    ref.current.position.y = def.pos[1] + Math.sin(t * def.speed * 1.6 + def.pos[0]) * 0.4;
  });
  return (
    <mesh ref={ref} position={def.pos} scale={def.scale}>
      {def.type === 0 && <icosahedronGeometry args={[1, 0]} />}
      {def.type === 1 && <torusGeometry args={[0.9, 0.3, 8, 22]} />}
      {def.type === 2 && <octahedronGeometry args={[1, 0]} />}
      {def.type === 3 && <torusKnotGeometry args={[0.7, 0.22, 48, 8]} />}
      {def.type === 4 && <dodecahedronGeometry args={[1, 0]} />}
      <meshBasicMaterial color={def.color} wireframe transparent opacity={0.22} />
    </mesh>
  );
}

function FloatingShapes() {
  const group = useRef<THREE.Group>(null);

  const shapes = useMemo<ShapeDef[]>(() => {
    const rand = mulberry32(777);
    return Array.from({ length: 16 }, (_, i) => ({
      type: i % 5,
      pos: [
        (rand() - 0.5) * 14,
        -(i / 16) * SPREAD_Y + rand() * 1.5 + 1,
        -2.5 - rand() * 5,
      ] as [number, number, number],
      scale: 0.45 + rand() * 0.9,
      speed: 0.15 + rand() * 0.35,
      color: COLORS[Math.floor(rand() * COLORS.length)],
    }));
  }, []);

  useFrame(({ pointer }) => {
    if (!group.current) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = window.scrollY / max;
    // shapes rise past the camera as the user scrolls down the page
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      progress * SPREAD_Y,
      0.06
    );
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.18,
      0.05
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.1,
      0.05
    );
  });

  return (
    <group ref={group}>
      {shapes.map((def, i) => (
        <ShapeMesh key={i} def={def} />
      ))}
    </group>
  );
}

function StarDust() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const rand = mulberry32(4242);
    const n = 900;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (rand() - 0.5) * 24;
      arr[i * 3 + 1] = (rand() - 0.5) * 18;
      arr[i * 3 + 2] = -3 - rand() * 8;
    }
    return arr;
  }, []);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = clock.getElapsedTime() * 0.008;
  });
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#93c5fd"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  );
}

/** Fixed full-page 3D backdrop: wireframe geometry drifts past as you scroll. */
export default function SceneBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <FloatingShapes />
        <StarDust />
      </Canvas>
    </div>
  );
}
