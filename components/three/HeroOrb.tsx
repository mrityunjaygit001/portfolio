"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial, useTexture } from "@react-three/drei";
import * as THREE from "three";

function Globe() {
  const group = useRef<THREE.Group>(null);
  const [dayMap, lightsMap] = useTexture(
    ["/textures/earth.jpg", "/textures/earth-lights.png"],
    (textures) => {
      for (const t of textures) t.colorSpace = THREE.SRGBColorSpace;
    }
  );

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = t * 0.06 + pointer.x * 0.35;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.2,
      0.05
    );
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.7}>
      <group ref={group}>
        {/* earth */}
        <mesh>
          <sphereGeometry args={[1.5, 64, 64]} />
          <meshStandardMaterial
            map={dayMap}
            emissiveMap={lightsMap}
            emissive="#7dd3fc"
            emissiveIntensity={1.1}
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
        {/* atmosphere rim glow */}
        <mesh scale={1.045}>
          <sphereGeometry args={[1.5, 48, 48]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.1}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh scale={1.12}>
          <sphereGeometry args={[1.5, 48, 48]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.045}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* orbit ring */}
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.15, 0.008, 12, 140]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

// deterministic PRNG so particle positions are stable across renders
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Galaxy() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const rand = mulberry32(20260704);
    const n = 1400;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 2.6 + rand() * 3.4;
      const theta = rand() * Math.PI * 2;
      const y = (rand() - 0.5) * 2.2;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#93c5fd"
        size={0.014}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

export default function HeroOrb() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!pointer-events-none"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 2, 4]} intensity={2.4} color="#e0f2fe" />
      <pointLight position={[-4, -2, -3]} intensity={2} color="#0ea5e9" />
      <Suspense fallback={null}>
        <Globe />
        <Galaxy />
      </Suspense>
    </Canvas>
  );
}
