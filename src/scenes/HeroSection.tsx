'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { SceneCanvas } from '@/components/three/SceneCanvas';
import { QuantumMachine } from '@/components/three/QuantumMachine';

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1.5, delay: 0.5, ease: 'power3.out' }
      );
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, delay: 1, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      id="hero"
    >
      {/* 3D Scene Background */}
      <div className="absolute inset-0 z-0">
        <SceneCanvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <QuantumMachine />
        </SceneCanvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-space-black/40 via-transparent to-space-black" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-space-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-quantum/30 bg-cyan-quantum/5">
            <span className="w-2 h-2 rounded-full bg-cyan-quantum animate-pulse" />
            <span className="text-xs font-mono text-cyan-quantum tracking-wider">
              NETWORK STATUS: ACTIVE
            </span>
          </div>
        </motion.div>

        {/* Main headline */}
        <h1
          ref={headlineRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none"
        >
          <span className="text-gradient-hero">CHANDELIER</span>
          <span className="block text-gradient-gold mt-2">-64</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subRef}
          className="mt-8 text-lg md:text-xl text-arctic-muted/60 max-w-2xl font-light tracking-wide"
        >
          Quantum Infrastructure For The Next Generation
        </p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <button className="quantum-button quantum-button-primary">
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              ACTIVATE NETWORK
            </span>
          </button>
          <button className="quantum-button">
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              EXPLORE SYSTEM
            </span>
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-arctic-muted/40 uppercase">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 border border-cyan-quantum/30 rounded-full flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-cyan-quantum rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
