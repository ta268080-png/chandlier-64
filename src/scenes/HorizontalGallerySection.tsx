'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    title: 'Quantum Entanglement',
    description: 'Instantaneous data correlation across unlimited distances',
    stat: '64 Qubits',
    color: '#00E5FF',
    icon: '◎',
  },
  {
    title: 'Cryogenic Cooling',
    description: 'Near-absolute-zero temperatures maintaining quantum coherence',
    stat: '15 mK',
    color: '#7C4DFF',
    icon: '❄',
  },
  {
    title: 'Neural Pathways',
    description: 'Self-organizing computational routes for optimal processing',
    stat: '2.4 PH/s',
    color: '#FF4FD8',
    icon: '⟟',
  },
  {
    title: 'Energy Core',
    description: 'Self-sustaining plasma reactor with unlimited output',
    stat: '∞ kW',
    color: '#FFD54F',
    icon: '✦',
  },
  {
    title: 'Golden Stages',
    description: 'Multi-layered superconducting processing architecture',
    stat: '99.999%',
    color: '#00E5FF',
    icon: '⬡',
  },
  {
    title: 'Network Mesh',
    description: 'Decentralized quantum mesh connecting 2,847 nodes globally',
    stat: '2,847 Nodes',
    color: '#7C4DFF',
    icon: '◈',
  },
];

export function HorizontalGallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      const trackWidth = track.scrollWidth;
      const containerWidth = container.offsetWidth;
      const distance = trackWidth - containerWidth;

      gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${distance}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden">
      {/* Background animated grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }} />
        <div className="absolute inset-0 bg-gradient-to-r from-space-black via-transparent to-space-black" />
      </div>

      {/* Section header (pinned) */}
      <div className="relative z-10 pt-20 pb-8 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <p className="text-xs font-mono text-cyan-quantum tracking-[0.3em] uppercase mb-3">
            System Architecture
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient-cyan">
            QUANTUM MACHINE ASSEMBLY
          </h2>
          <p className="mt-4 text-arctic-muted/40 max-w-md text-sm">
            Scroll to explore each component of the machine
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll track */}
      <div ref={containerRef} className="relative z-10 h-[calc(100vh-200px)] flex items-center overflow-hidden px-6">
        <div ref={trackRef} className="flex gap-8 pl-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-[380px] md:w-[450px] group"
            >
              <div
                className="relative h-[400px] rounded-2xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2"
                style={{
                  background: `linear-gradient(160deg, rgba(10,14,26,0.95), rgba(10,14,26,0.8))`,
                  border: `1px solid rgba(255,255,255,0.06)`,
                  boxShadow: `0 20px 60px rgba(0,0,0,0.4)`,
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow: `inset 0 0 60px ${item.color}10, 0 0 40px ${item.color}08`,
                    border: `1px solid ${item.color}30`,
                  }}
                />

                {/* Depth indicator - cards at different z-depths */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                    opacity: 0.5,
                  }}
                />

                {/* Content */}
                <div className="relative h-full flex flex-col p-8">
                  {/* Large icon */}
                  <div className="flex-1 flex items-center justify-center">
                    <motion.div
                      className="text-8xl transition-transform duration-500 group-hover:scale-110"
                      style={{
                        color: item.color,
                        textShadow: `0 0 40px ${item.color}40`,
                      }}
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  {/* Info */}
                  <div>
                    {/* Stat badge */}
                    <div
                      className="inline-flex px-3 py-1 rounded-full text-xs font-mono mb-4"
                      style={{
                        background: `${item.color}15`,
                        color: item.color,
                        border: `1px solid ${item.color}25`,
                      }}
                    >
                      {item.stat}
                    </div>

                    <h3 className="font-display text-xl font-bold text-arctic-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-arctic-muted/50 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Floating particle effect on hover */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {[...Array(5)].map((_, pi) => (
                    <motion.div
                      key={pi}
                      className="absolute w-1 h-1 rounded-full"
                      style={{
                        background: item.color,
                        left: `${20 + pi * 15}%`,
                        bottom: '20%',
                      }}
                      animate={{
                        y: [0, -60, -120],
                        opacity: [0, 0.8, 0],
                        scale: [0, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: pi * 0.3,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll progress bar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-white/10 rounded-full overflow-hidden z-20">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-quantum to-purple-quantum rounded-full"
          style={{ width: '20%' }}
        />
      </div>
    </section>
  );
}
