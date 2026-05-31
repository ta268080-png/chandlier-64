'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneCanvas } from '@/components/three/SceneCanvas';
import { QuantumMachine } from '@/components/three/QuantumMachine';

gsap.registerPlugin(ScrollTrigger);

// Floating particle that reacts to cursor
function FloatingParticle({ delay, size, color, baseX, baseY }: {
  delay: number; size: number; color: string; baseX: number; baseY: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent)`,
        left: `${baseX}%`,
        top: `${baseY}%`,
        filter: `blur(${size > 6 ? 1 : 0}px)`,
      }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 15, -10, 5, 0],
        opacity: [0.3, 0.8, 0.5, 0.7, 0.3],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut',
      }}
    />
  );
}

// Neon ring component with pulsing animation
function NeonRing({ size, color, delay, thickness }: {
  size: number; color: string; delay: number; thickness: number;
}) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        border: `${thickness}px solid ${color}`,
        boxShadow: `0 0 ${size / 8}px ${color}, inset 0 0 ${size / 10}px ${color}40`,
      }}
      animate={{
        scale: [1, 1.05, 0.98, 1.02, 1],
        opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
        rotate: [0, 360],
      }}
      transition={{
        scale: { duration: 4, repeat: Infinity, delay },
        opacity: { duration: 3, repeat: Infinity, delay },
        rotate: { duration: 20 + delay * 5, repeat: Infinity, ease: 'linear' },
      }}
    />
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setMousePos({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline entrance
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 80, scale: 0.9, rotateX: 15 },
        { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 1.8, delay: 0.5, ease: 'power4.out' }
      );
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.4, delay: 1.0, ease: 'power3.out' }
      );

      // Scroll-triggered morph: hero elements float away
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=100%',
          scrub: 1.5,
          pin: true,
          onUpdate: (self) => setScrollProgress(self.progress),
        },
      });

      // Content fades and lifts
      tl.to(contentRef.current, {
        y: -120,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power2.inOut',
      }, 0);

      // Parallax layers separate
      tl.to('.hero-layer-fg', {
        y: -200,
        scale: 1.1,
        opacity: 0,
        duration: 1,
      }, 0);

      tl.to('.hero-layer-mg', {
        y: -100,
        scale: 1.05,
        opacity: 0,
        duration: 1,
      }, 0.1);

      tl.to('.hero-layer-bg', {
        y: -50,
        opacity: 0.3,
        duration: 1,
      }, 0.2);

      // Neon rings expand
      tl.to('.hero-neon-ring', {
        scale: 3,
        opacity: 0,
        duration: 1,
      }, 0.1);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Parallax transform based on mouse
  const fgTransform = `translate3d(${mousePos.x * -30}px, ${mousePos.y * -20}px, 0) rotateY(${mousePos.x * 3}deg) rotateX(${mousePos.y * -2}deg)`;
  const mgTransform = `translate3d(${mousePos.x * -15}px, ${mousePos.y * -10}px, 0)`;
  const bgTransform = `translate3d(${mousePos.x * -5}px, ${mousePos.y * -3}px, 0)`;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      id="hero"
    >
      {/* Background layer - deep space with volumetric fog */}
      <div
        className="hero-layer-bg absolute inset-0 z-0"
        style={{ transform: bgTransform, transition: 'transform 0.3s ease-out' }}
      >
        {/* Volumetric fog effect */}
        <div className="absolute inset-0 bg-gradient-radial from-purple-quantum/5 via-transparent to-transparent animate-pulse-slow" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse at ${50 + mousePos.x * 10}% ${50 + mousePos.y * 10}%, rgba(0,229,255,0.08) 0%, transparent 70%)`,
          }}
        />
        {/* Animated grid floor */}
        <div className="absolute bottom-0 left-0 right-0 h-[60%] opacity-30"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(5,7,13,0.9) 100%)',
          }}
        >
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(0,229,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,229,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            transform: `perspective(500px) rotateX(60deg) translateY(${scrollProgress * 100}px)`,
            transformOrigin: 'bottom center',
          }} />
        </div>
      </div>

      {/* Midground layer - 3D Scene */}
      <div
        className="hero-layer-mg absolute inset-0 z-10"
        style={{ transform: mgTransform, transition: 'transform 0.2s ease-out' }}
      >
        <SceneCanvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <QuantumMachine />
        </SceneCanvas>
      </div>

      {/* Foreground layer - floating elements + neon rings */}
      <div
        ref={parallaxRef}
        className="hero-layer-fg absolute inset-0 z-20 pointer-events-none"
        style={{ transform: fgTransform, transition: 'transform 0.15s ease-out' }}
      >
        {/* Neon pulsing rings */}
        <NeonRing size={400} color="rgba(0,229,255,0.4)" delay={0} thickness={1} />
        <NeonRing size={550} color="rgba(124,77,255,0.3)" delay={1} thickness={1} />
        <NeonRing size={700} color="rgba(255,79,216,0.2)" delay={2} thickness={1} />

        {/* Floating particles reacting to cursor */}
        {Array.from({ length: 40 }).map((_, i) => (
          <FloatingParticle
            key={i}
            delay={i * 0.3}
            size={Math.random() * 6 + 2}
            color={['#00E5FF', '#7C4DFF', '#FF4FD8', '#FFD54F'][i % 4]}
            baseX={Math.random() * 100}
            baseY={Math.random() * 100}
          />
        ))}
      </div>

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 z-25 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-space-black/60 via-transparent to-space-black" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-space-black/90" />
        {/* Dynamic light reflection */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${50 + mousePos.x * 20}% ${50 + mousePos.y * 15}%, rgba(0,229,255,0.1) 0%, transparent 50%)`,
            transition: 'background 0.3s ease-out',
          }}
        />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-30 h-full flex flex-col items-center justify-center text-center px-6 perspective-1000">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-quantum/30 bg-cyan-quantum/5 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-quantum animate-pulse" />
            <span className="text-xs font-mono text-cyan-quantum tracking-wider">
              NETWORK STATUS: ACTIVE
            </span>
            <span className="w-px h-3 bg-cyan-quantum/30" />
            <span className="text-xs font-mono text-cyan-quantum/60 tracking-wider">
              ISOLATED CORE
            </span>
          </div>
        </motion.div>

        {/* Main headline with 3D perspective */}
        <h1
          ref={headlineRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tight leading-none preserve-3d"
          style={{
            transform: `rotateY(${mousePos.x * 2}deg) rotateX(${mousePos.y * -1}deg)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <span className="text-gradient-hero block">CHANDELIER</span>
          <span className="block text-gradient-gold mt-2 text-[0.6em]">-64</span>
        </h1>

        {/* Subtitle with typing effect */}
        <p
          ref={subRef}
          className="mt-8 text-lg md:text-xl lg:text-2xl text-arctic-muted/60 max-w-2xl font-light tracking-wide"
        >
          <span className="text-cyan-quantum/80">Quantum Infrastructure</span>{' '}
          For The Next Generation
        </p>

        {/* Processor label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-6 text-[10px] font-mono text-arctic-muted/30 tracking-[0.4em] uppercase"
        >
          CRYOGENIC PROCESSOR &bull; 64-QUBIT ENTANGLEMENT &bull; ZERO-LOSS TRANSMISSION
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col sm:flex-row gap-4"
        >
          <button className="quantum-button quantum-button-primary group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              ACTIVATE NETWORK
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-quantum/20 to-purple-quantum/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
          <button className="quantum-button group relative overflow-hidden">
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
            <motion.div
              animate={{ opacity: [1, 0.3, 1], height: ['8px', '4px', '8px'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 bg-cyan-quantum rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Light streaks that travel across surfaces */}
      <div className="absolute inset-0 z-35 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute h-[1px] w-[200px] top-[30%] -left-[200px]"
          style={{ background: 'linear-gradient(90deg, transparent, #00E5FF, transparent)' }}
          animate={{ x: [0, window?.innerWidth ? window.innerWidth + 400 : 2000] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: 'linear' }}
        />
        <motion.div
          className="absolute h-[1px] w-[150px] top-[60%] -left-[150px]"
          style={{ background: 'linear-gradient(90deg, transparent, #7C4DFF, transparent)' }}
          animate={{ x: [0, window?.innerWidth ? window.innerWidth + 300 : 2000] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: 'linear', delay: 2 }}
        />
        <motion.div
          className="absolute w-[1px] h-[100px] left-[70%] -top-[100px]"
          style={{ background: 'linear-gradient(180deg, transparent, #FFD54F, transparent)' }}
          animate={{ y: [0, window?.innerHeight ? window.innerHeight + 200 : 1200] }}
          transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 4, ease: 'linear', delay: 1 }}
        />
      </div>
    </section>
  );
}
