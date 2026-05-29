'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

// Golden rotating rings
function GoldenRings({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null!);
  const rings = useMemo(() => [
    { radius: 2.2, thickness: 0.04, rotation: [0, 0, 0], speed: 0.3 },
    { radius: 2.6, thickness: 0.03, rotation: [Math.PI / 4, 0, 0], speed: -0.2 },
    { radius: 3.0, thickness: 0.035, rotation: [0, Math.PI / 3, Math.PI / 6], speed: 0.15 },
    { radius: 3.4, thickness: 0.025, rotation: [-Math.PI / 5, Math.PI / 4, 0], speed: -0.25 },
  ], []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      child.rotation.z += rings[i].speed * 0.01;
      child.rotation.x += rings[i].speed * 0.005;
    });
  });

  return (
    <group ref={group}>
      {rings.map((ring, i) => (
        <mesh
          key={i}
          rotation={ring.rotation as [number, number, number]}
          scale={progress > 0.2 ? 1 : 0}
        >
          <torusGeometry args={[ring.radius, ring.thickness, 32, 128]} />
          <meshStandardMaterial
            color="#FFD54F"
            emissive="#FFCA28"
            emissiveIntensity={0.5}
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// Cryogenic core sphere
function CryogenicCore({ progress }: { progress: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<any>(null!);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.y = t * 0.1;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} scale={progress > 0.1 ? 1.2 : 0}>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshTransmissionMaterial
          ref={materialRef}
          backside
          samples={8}
          thickness={0.5}
          chromaticAberration={0.3}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.3}
          temporalDistortion={0.1}
          iridescence={1}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          color="#00E5FF"
          transmission={0.95}
          roughness={0.05}
        />
      </mesh>
    </Float>
  );
}

// Energy core at center
function EnergyCore({ progress }: { progress: number }) {
  const coreRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!coreRef.current || !glowRef.current) return;
    const t = state.clock.elapsedTime;
    const pulse = Math.sin(t * 2) * 0.1 + 1;
    coreRef.current.scale.setScalar(pulse * 0.5);
    glowRef.current.scale.setScalar(pulse * 0.8);
    glowRef.current.material.opacity = 0.3 + Math.sin(t * 3) * 0.1;
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.3} />
      </mesh>
      <pointLight color="#00E5FF" intensity={progress * 5} distance={10} decay={2} />
    </group>
  );
}

// Plasma energy streams
function PlasmaStreams({ progress }: { progress: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const streams = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(
          Math.cos(angle) * 1.5,
          Math.sin(angle * 0.5) * 0.5,
          Math.sin(angle) * 1.5
        ),
        new THREE.Vector3(
          Math.cos(angle) * 3,
          Math.sin(angle * 2) * 0.3,
          Math.sin(angle) * 3
        ),
      ]);
      arr.push(curve);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={groupRef}>
      {streams.map((curve, i) => (
        <mesh key={i} scale={progress > 0.3 ? 1 : 0}>
          <tubeGeometry args={[curve, 64, 0.02, 8, false]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#00E5FF' : '#7C4DFF'}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

// Floating hexagonal panels
function FloatingPanels({ progress }: { progress: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      child.position.y = Math.sin(t + i * 0.5) * 0.3;
      child.rotation.y = t * 0.1 + i;
    });
  });

  const panels = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      return {
        position: [
          Math.cos(angle) * 4,
          (Math.random() - 0.5) * 2,
          Math.sin(angle) * 4,
        ] as [number, number, number],
      };
    });
  }, []);

  return (
    <group ref={groupRef}>
      {panels.map((panel, i) => (
        <mesh
          key={i}
          position={panel.position}
          scale={progress > 0.4 ? 0.8 : 0}
          rotation={[0, (i / 6) * Math.PI * 2, 0]}
        >
          <planeGeometry args={[1.2, 0.8]} />
          <meshPhysicalMaterial
            color="#0A0E1A"
            emissive="#00E5FF"
            emissiveIntensity={0.1}
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

// Main Quantum Machine component
export function QuantumMachine() {
  const groupRef = useRef<THREE.Group>(null!);
  const { machineAssemblyProgress, scrollProgress } = useStore();
  const { pointer } = useThree();
  const progress = Math.max(machineAssemblyProgress, 0.5);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Mouse parallax
    groupRef.current.rotation.y += (pointer.x * 0.3 - groupRef.current.rotation.y) * 0.02;
    groupRef.current.rotation.x += (pointer.y * 0.1 - groupRef.current.rotation.x) * 0.02;
  });

  return (
    <group ref={groupRef}>
      <EnergyCore progress={progress} />
      <CryogenicCore progress={progress} />
      <GoldenRings progress={progress} />
      <PlasmaStreams progress={progress} />
      <FloatingPanels progress={progress} />
      
      {/* Ambient particles */}
      <Sparkles
        count={200}
        scale={8}
        size={1.5}
        speed={0.4}
        opacity={0.5}
        color="#00E5FF"
      />
      <Sparkles
        count={100}
        scale={6}
        size={1}
        speed={0.3}
        opacity={0.3}
        color="#7C4DFF"
      />
    </group>
  );
}
