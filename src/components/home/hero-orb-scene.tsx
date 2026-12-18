"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import type { Group, Mesh, Points } from "three";

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const PARTICLE_POSITIONS = (() => {
  const count = 520;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 1.6 + pseudoRandom(i * 3 + 1) * 1.8;
    const theta = pseudoRandom(i * 3 + 2) * Math.PI * 2;
    const phi = Math.acos(2 * pseudoRandom(i * 3 + 3) - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = r * Math.cos(phi);
  }
  return pos;
})();

function ParticleField() {
  const positions = PARTICLE_POSITIONS;

  const pointsRef = useRef<Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#A3FF12"
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function TechnologyOrb() {
  const groupRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    pointer.current.x += (state.pointer.x - pointer.current.x) * 0.06;
    pointer.current.y += (state.pointer.y - pointer.current.y) * 0.06;

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.18 + pointer.current.x * 0.35;
      groupRef.current.rotation.x =
        Math.sin(t * 0.2) * 0.08 + pointer.current.y * 0.12;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <ParticleField />
      <mesh ref={coreRef} scale={1.22}>
        <icosahedronGeometry args={[1.22, 2]} />
        <meshBasicMaterial
          color="#00E5FF"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>
      <Sphere args={[0.92, 48, 48]}>
        <MeshDistortMaterial
          color="#A3FF12"
          emissive="#4d7a0a"
          emissiveIntensity={0.75}
          roughness={0.2}
          metalness={0.45}
          distort={0.32}
          speed={1.6}
        />
      </Sphere>
      <Sphere args={[1.05, 24, 24]}>
        <meshBasicMaterial
          color="#A3FF12"
          wireframe
          transparent
          opacity={0.12}
        />
      </Sphere>
    </group>
  );
}

export function HeroOrbScene() {
  return (
    <Canvas
      className="!h-full !w-full"
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.28} />
      <pointLight position={[4, 4, 6]} intensity={1.35} color="#A3FF12" />
      <pointLight position={[-3, -2, 4]} intensity={0.85} color="#00E5FF" />
      <Suspense fallback={null}>
        <TechnologyOrb />
      </Suspense>
    </Canvas>
  );
}