'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';

interface QuantumChip3DProps {
  tier: 'nano' | 'embedded' | 'cognitive' | 'neural';
  position?: [number, number, number];
  onHover?: (hovered: boolean) => void;
  onClick?: () => void;
}

const tierConfig = {
  nano: {
    color: '#00E5FF',
    emissive: '#00B8D4',
    size: 0.8,
    complexity: 1,
  },
  embedded: {
    color: '#7C4DFF',
    emissive: '#651FFF',
    size: 1.0,
    complexity: 2,
  },
  cognitive: {
    color: '#FF4FD8',
    emissive: '#E040FB',
    size: 1.2,
    complexity: 3,
  },
  neural: {
    color: '#FFD54F',
    emissive: '#FFCA28',
    size: 1.4,
    complexity: 4,
  },
};

export function QuantumChip3D({ tier, position = [0, 0, 0], onHover, onClick }: QuantumChip3DProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  const config = tierConfig[tier];

  // Circuit board lines
  const circuitLines = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const count = config.complexity * 4;
    for (let i = 0; i < count; i++) {
      const startX = (Math.random() - 0.5) * config.size * 0.8;
      const startZ = (Math.random() - 0.5) * config.size * 0.8;
      const points = [
        new THREE.Vector3(startX, 0.06, startZ),
        new THREE.Vector3(startX + (Math.random() - 0.5) * 0.3, 0.06, startZ),
        new THREE.Vector3(startX + (Math.random() - 0.5) * 0.3, 0.06, startZ + (Math.random() - 0.5) * 0.3),
      ];
      lines.push(points);
    }
    return lines;
  }, [config]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    if (hovered) {
      groupRef.current.rotation.y += 0.02;
    } else {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.3;
    }
  });

  const handlePointerEnter = () => {
    setHovered(true);
    onHover?.(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerLeave = () => {
    setHovered(false);
    onHover?.(false);
    document.body.style.cursor = 'auto';
  };

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group
        ref={groupRef}
        position={position}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        scale={hovered ? 1.15 : 1}
      >
        {/* Main chip body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[config.size, 0.1, config.size]} />
          <meshPhysicalMaterial
            color="#0A0E1A"
            metalness={0.95}
            roughness={0.05}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Glowing top layer */}
        <mesh position={[0, 0.051, 0]}>
          <boxGeometry args={[config.size * 0.9, 0.01, config.size * 0.9]} />
          <meshStandardMaterial
            color={config.color}
            emissive={config.emissive}
            emissiveIntensity={hovered ? 2 : 0.5}
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Central processor */}
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[config.size * 0.3, 0.02, config.size * 0.3]} />
          <meshStandardMaterial
            color={config.color}
            emissive={config.emissive}
            emissiveIntensity={hovered ? 3 : 1}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>

        {/* Circuit lines */}
        {circuitLines.map((points, i) => {
          const curve = new THREE.CatmullRomCurve3(points);
          return (
            <mesh key={i}>
              <tubeGeometry args={[curve, 20, 0.003, 4, false]} />
              <meshBasicMaterial
                color={config.color}
                transparent
                opacity={hovered ? 0.9 : 0.3}
              />
            </mesh>
          );
        })}

        {/* Connection pins */}
        {Array.from({ length: 8 }).map((_, i) => {
          const side = Math.floor(i / 2);
          const idx = i % 2;
          const offset = (idx - 0.5) * config.size * 0.4;
          let pos: [number, number, number];
          
          switch (side) {
            case 0: pos = [config.size / 2 + 0.05, 0, offset]; break;
            case 1: pos = [-config.size / 2 - 0.05, 0, offset]; break;
            case 2: pos = [offset, 0, config.size / 2 + 0.05]; break;
            default: pos = [offset, 0, -config.size / 2 - 0.05]; break;
          }
          
          return (
            <mesh key={i} position={pos}>
              <boxGeometry args={[0.08, 0.04, 0.04]} />
              <meshStandardMaterial
                color="#FFD54F"
                metalness={0.95}
                roughness={0.1}
              />
            </mesh>
          );
        })}

        {/* Energy glow on hover */}
        {hovered && (
          <pointLight
            position={[0, 0.5, 0]}
            color={config.color}
            intensity={3}
            distance={3}
            decay={2}
          />
        )}
      </group>
    </Float>
  );
}
