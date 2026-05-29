'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function NetworkNodes() {
  const pointsRef = useRef<THREE.Points>(null!);
  
  const { positions, colors } = useMemo(() => {
    const count = 500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const radius = 2.1;
    
    for (let i = 0; i < count; i++) {
      // Distribute on sphere
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      
      pos[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
      pos[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.cos(phi);
      
      // Random color between cyan and purple
      const mix = Math.random();
      col[i * 3] = mix * 0 + (1 - mix) * 0.486;
      col[i * 3 + 1] = mix * 0.898 + (1 - mix) * 0.302;
      col[i * 3 + 2] = mix * 1 + (1 - mix) * 1;
    }
    
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function ConnectionLines() {
  const linesRef = useRef<THREE.Group>(null!);
  
  const connections = useMemo(() => {
    const lines: [THREE.Vector3, THREE.Vector3][] = [];
    const count = 40;
    const radius = 2.1;
    
    for (let i = 0; i < count; i++) {
      const phi1 = Math.random() * Math.PI;
      const theta1 = Math.random() * Math.PI * 2;
      const phi2 = phi1 + (Math.random() - 0.5) * 0.5;
      const theta2 = theta1 + (Math.random() - 0.5) * 0.5;
      
      const start = new THREE.Vector3(
        radius * Math.cos(theta1) * Math.sin(phi1),
        radius * Math.sin(theta1) * Math.sin(phi1),
        radius * Math.cos(phi1)
      );
      
      const end = new THREE.Vector3(
        radius * Math.cos(theta2) * Math.sin(phi2),
        radius * Math.sin(theta2) * Math.sin(phi2),
        radius * Math.cos(phi2)
      );
      
      lines.push([start, end]);
    }
    
    return lines;
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    linesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={linesRef}>
      {connections.map((points, i) => (
        <Line
          key={i}
          points={[points[0], points[1]]}
          color={i % 2 === 0 ? '#00E5FF' : '#7C4DFF'}
          lineWidth={0.5}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  );
}

export function Globe() {
  const globeRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!globeRef.current) return;
    globeRef.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <group ref={globeRef}>
      {/* Main sphere */}
      <Sphere args={[2, 64, 64]}>
        <meshPhysicalMaterial
          color="#05070D"
          metalness={0.1}
          roughness={0.8}
          transparent
          opacity={0.6}
          wireframe
        />
      </Sphere>
      
      {/* Inner glow */}
      <Sphere args={[1.95, 32, 32]}>
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.02}
        />
      </Sphere>

      {/* Atmosphere */}
      <Sphere args={[2.15, 64, 64]}>
        <meshPhysicalMaterial
          color="#00E5FF"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </Sphere>

      <NetworkNodes />
      <ConnectionLines />
      
      <Sparkles
        count={100}
        scale={5}
        size={0.8}
        speed={0.2}
        opacity={0.3}
        color="#00E5FF"
      />
    </group>
  );
}
