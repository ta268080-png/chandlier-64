'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const components = [
  {
    name: 'Outer Shell',
    description: 'Quantum-grade titanium alloy housing with electromagnetic shielding',
    color: '#00E5FF',
    icon: '⬡',
  },
  {
    name: 'Cryogenic Chamber',
    description: 'Near-absolute-zero cooling system maintaining quantum coherence',
    color: '#7C4DFF',
    icon: '❄',
  },
  {
    name: 'Golden Stages',
    description: 'Multi-layered processing stages with superconducting connectors',
    color: '#FFD54F',
    icon: '◎',
  },
  {
    name: 'Quantum Processor',
    description: 'Core computational unit with 64-qubit entanglement capacity',
    color: '#FF4FD8',
    icon: '◈',
  },
  {
    name: 'Coaxial Cables',
    description: 'Zero-loss energy transmission lines connecting all subsystems',
    color: '#00E5FF',
    icon: '⟟',
  },
  {
    name: 'Energy Core',
    description: 'Self-sustaining plasma reactor providing unlimited processing power',
    color: '#FFD54F',
    icon: '✦',
  },
];

export function AssemblySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-20%' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.assembly-component',
        { opacity: 0, x: -50, rotateY: -15 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-32 px-6"
      id="system"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-xs font-mono text-cyan-quantum tracking-[0.3em] uppercase mb-4">
            System Architecture
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-cyan">
            QUANTUM MACHINE ASSEMBLY
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto">
            Every component engineered for maximum quantum computational output
          </p>
        </motion.div>

        {/* Components grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {components.map((component, i) => (
            <div
              key={i}
              className="assembly-component group perspective-1000"
            >
              <div className="relative glass-card p-8 h-full overflow-hidden">
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundColor: component.color }}
                />
                
                {/* Icon */}
                <div
                  className="text-4xl mb-6 w-16 h-16 rounded-xl flex items-center justify-center border"
                  style={{
                    borderColor: `${component.color}33`,
                    backgroundColor: `${component.color}0D`,
                  }}
                >
                  <span style={{ color: component.color }}>{component.icon}</span>
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-bold mb-3 text-arctic-white tracking-wide">
                  {component.name}
                </h3>
                <p className="text-sm text-arctic-muted/60 leading-relaxed">
                  {component.description}
                </p>

                {/* Energy line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px]">
                  <div
                    className="h-full w-0 group-hover:w-full transition-all duration-700"
                    style={{ backgroundColor: component.color }}
                  />
                </div>

                {/* Corner accent */}
                <div
                  className="absolute top-3 right-3 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: component.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
