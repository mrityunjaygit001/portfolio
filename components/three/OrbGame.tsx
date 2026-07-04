"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ORB_COLORS = ["#22d3ee", "#38bdf8", "#818cf8", "#7dd3fc", "#3b82f6", "#e2e8f0"];
const BOUNDS = { x: 4.4, y: 2.3, z: 1.6 };

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Orb({
  seed,
  color,
  playingRef,
  onPop,
}: {
  seed: number;
  color: string;
  playingRef: React.RefObject<boolean>;
  onPop: () => void;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const state = useRef(
    (() => {
      const rand = mulberry32(seed);
      return {
        pos: new THREE.Vector3(
          (rand() - 0.5) * 2 * BOUNDS.x,
          (rand() - 0.5) * 2 * BOUNDS.y,
          (rand() - 0.5) * 2 * BOUNDS.z
        ),
        vel: new THREE.Vector3(
          (rand() - 0.5) * 2.6,
          (rand() - 0.5) * 2.6,
          (rand() - 0.5) * 1.4
        ),
        rand,
        popT: -1, // shrink animation timer after a hit
      };
    })()
  );

  useFrame((_, dt) => {
    const s = state.current;
    const m = mesh.current;
    if (!m) return;
    const speed = playingRef.current ? 1 : 0.35;
    s.pos.addScaledVector(s.vel, dt * speed);
    // bounce off invisible walls
    (["x", "y", "z"] as const).forEach((axis) => {
      if (Math.abs(s.pos[axis]) > BOUNDS[axis]) {
        s.pos[axis] = Math.sign(s.pos[axis]) * BOUNDS[axis];
        s.vel[axis] *= -1;
      }
    });
    m.position.copy(s.pos);

    if (s.popT >= 0) {
      s.popT += dt;
      const k = Math.min(1, s.popT / 0.25);
      m.scale.setScalar(0.2 + k * 0.8); // regrow after pop
      if (k >= 1) s.popT = -1;
    }
  });

  const handlePop = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!playingRef.current) return;
    const s = state.current;
    onPop();
    // teleport elsewhere, speed up slightly, shrink-regrow
    s.pos.set(
      (s.rand() - 0.5) * 2 * BOUNDS.x,
      (s.rand() - 0.5) * 2 * BOUNDS.y,
      (s.rand() - 0.5) * 2 * BOUNDS.z
    );
    s.vel.multiplyScalar(1.07);
    s.popT = 0;
  };

  return (
    <mesh ref={mesh} onPointerDown={handlePop}>
      <sphereGeometry args={[0.34, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.3}
        roughness={0.15}
        metalness={0.5}
      />
    </mesh>
  );
}

function Arena() {
  return (
    <mesh>
      <boxGeometry args={[BOUNDS.x * 2 + 0.8, BOUNDS.y * 2 + 0.8, BOUNDS.z * 2 + 0.8]} />
      <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

export default function OrbGame({
  playingRef,
  onPop,
}: {
  playingRef: React.RefObject<boolean>;
  onPop: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#60a5fa" />
      <pointLight position={[-5, -3, 4]} intensity={30} color="#818cf8" />
      <Arena />
      {ORB_COLORS.map((color, i) => (
        <Orb
          key={i}
          seed={1000 + i * 97}
          color={color}
          playingRef={playingRef}
          onPop={onPop}
        />
      ))}
    </Canvas>
  );
}
