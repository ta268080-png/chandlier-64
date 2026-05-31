'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'AI-Powered Optimization',
    description: 'Self-learning algorithms that continuously optimize quantum processing routes for maximum efficiency.',
    icon: '◎',
    color: '#00E5FF',
    stats: '99.97% Efficiency',
  },
  {
    title: '3D Network Visualization',
    description: 'Real-time holographic display of all connected quantum nodes across the global network.',
    icon: '⬡',
    color: '#7C4DFF',
    stats: '2,847 Nodes Live',
  },
  {
    title: 'Instant Energy Transfer',
    description: 'Zero-loss quantum tunneling enables instantaneous computational energy transfer between nodes.',
    icon: '✦',
    color: '#FFD54F',
    stats: '< 0.001ms Latency',
  },
  {
    title: 'Military-Grade Security',
    description: 'Post-quantum cryptographic protocols securing all transactions and data transfers.',
    icon: '◈',
    color: '#FF4FD8',
    stats: '256-bit QKD',
  },
];

function HolographicPanel({ feature, index }: { feature: typeof features[0]; index: number }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isInView = useInView(panelRef, { once: true, margin: '-100px' });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      ref={panelRef}
      initial={{ opacity: 0, y: 60, rotateX: 10, rotateY: index % 2 === 0 ? -5 : 5 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0, rotateY: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-1000 group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
    >
      <div
        className="relative p-8 rounded-2xl overflow-hidden preserve-3d transition-transform duration-200"
        style={{
          transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
          background: 'linear-gradient(135deg, rgba(10,14,26,0.9), rgba(10,14,26,0.7))',
          border: `1px solid rgba(255,255,255,0.06)`,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Holographic scan line */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${feature.color}08 50%, transparent 100%)`,
            backgroundSize: '100% 40px',
          }}
          animate={{ backgroundPosition: ['0% 0%', '0% 100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Holographic glow */}
        <div
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700"
          style={{ background: feature.color }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Icon with glow */}
          <div className="flex items-start justify-between mb-6">
            <motion.div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
              style={{
                background: `${feature.color}10`,
                border: `1px solid ${feature.color}25`,
                color: feature.color,
                boxShadow: `0 0 20px ${feature.color}10`,
              }}
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {feature.icon}
            </motion.div>

            {/* Stats badge */}
            <div
              className="px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider"
              style={{
                background: `${feature.color}10`,
                color: feature.color,
                border: `1px solid ${feature.color}20`,
              }}
            >
              {feature.stats}
            </div>
          </div>

          <h3 className="font-display text-xl font-bold text-arctic-white tracking-wide mb-3">
            {feature.title}
          </h3>
          <p className="text-sm text-arctic-muted/50 leading-relaxed">
            {feature.description}
          </p>

          {/* Animated bottom bar */}
          <div className="mt-6 h-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }}
              initial={{ width: '0%' }}
              animate={isInView ? { width: '70%' } : {}}
              transition={{ duration: 1.5, delay: 0.5 + index * 0.2, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Corner markers */}
        <div className="absolute top-3 left-3 w-3 h-3 border-l border-t opacity-20 group-hover:opacity-60 transition-opacity" style={{ borderColor: feature.color }} />
        <div className="absolute top-3 right-3 w-3 h-3 border-r border-t opacity-20 group-hover:opacity-60 transition-opacity" style={{ borderColor: feature.color }} />
        <div className="absolute bottom-3 left-3 w-3 h-3 border-l border-b opacity-20 group-hover:opacity-60 transition-opacity" style={{ borderColor: feature.color }} />
        <div className="absolute bottom-3 right-3 w-3 h-3 border-r border-b opacity-20 group-hover:opacity-60 transition-opacity" style={{ borderColor: feature.color }} />
      </div>
    </motion.div>
  );
}

export function FeatureShowcaseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,229,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,229,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
          animate={{ backgroundPosition: ['0px 0px', '60px 60px'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        {/* Energy waves */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            border: '1px solid rgba(0,229,255,0.05)',
          }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            border: '1px solid rgba(124,77,255,0.05)',
          }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.2, 0, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
        {/* Digital pulse particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-quantum/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs font-mono text-purple-quantum tracking-[0.3em] uppercase mb-4">
            Infrastructure Layer
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold">
            <span className="text-gradient-purple">CORE FEATURES</span>
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto text-lg">
            Powering the most advanced decentralized quantum computing network
          </p>
        </motion.div>

        {/* Holographic panels grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => (
            <HolographicPanel key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
