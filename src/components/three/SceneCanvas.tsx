'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  Environment, 
  Stars,
  Preload,
  AdaptiveDpr,
  AdaptiveEvents,
  PerformanceMonitor,
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

interface SceneCanvasProps {
  children: React.ReactNode;
  className?: string;
  camera?: {
    position?: [number, number, number];
    fov?: number;
  };
  enablePostProcessing?: boolean;
}

export function SceneCanvas({
  children,
  className = '',
  camera = { position: [0, 0, 8], fov: 50 },
  enablePostProcessing = true,
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      <Canvas
        camera={{
          position: camera.position,
          fov: camera.fov,
          near: 0.1,
          far: 1000,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <PerformanceMonitor>
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
        </PerformanceMonitor>

        {/* Lighting */}
        <ambientLight intensity={0.1} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} color="#F5F9FF" />
        <pointLight position={[-3, 2, 4]} intensity={0.5} color="#00E5FF" />
        <pointLight position={[3, -2, -4]} intensity={0.3} color="#7C4DFF" />

        {/* Background */}
        <Stars radius={100} depth={50} count={3000} factor={4} fade speed={0.5} />
        <Environment preset="night" />

        {/* Scene content */}
        <Suspense fallback={null}>
          {children}
        </Suspense>

        {/* Post-processing */}
        {enablePostProcessing && (
          <EffectComposer>
            <Bloom
              intensity={0.8}
              luminanceThreshold={0.4}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL}
              offset={new THREE.Vector2(0.0005, 0.0005)}
            />
            <Vignette
              offset={0.3}
              darkness={0.7}
              blendFunction={BlendFunction.NORMAL}
            />
          </EffectComposer>
        )}

        <Preload all />
      </Canvas>
    </div>
  );
}
