'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    step: 1,
    title: 'Quantum Processor Activates',
    description: 'The cryogenic processor initializes, cooling to 15 millikelvins. Quantum coherence achieved.',
    icon: '◎',
    color: '#00E5FF',
    visual: 'processor',
  },
  {
    step: 2,
    title: 'Silicon Chips Connect',
    description: 'Your quantum silicon chips link to the machine, forming entangled processing pairs.',
    icon: '⬡',
    color: '#7C4DFF',
    visual: 'chips',
  },
  {
    step: 3,
    title: 'Energy Beams Establish',
    description: 'Zero-loss energy bridges form between nodes, creating instantaneous data corridors.',
    icon: '✦',
    color: '#FFD54F',
    visual: 'beams',
  },
  {
    step: 4,
    title: 'AI Optimizes Routes',
    description: 'Self-learning algorithms map the most efficient quantum pathways across the network.',
    icon: '◈',
    color: '#FF4FD8',
    visual: 'ai',
  },
  {
    step: 5,
    title: 'Network Goes Global',
    description: '2,847 nodes across 94 countries form a unified quantum computational mesh.',
    icon: '⟐',
    color: '#00E5FF',
    visual: 'global',
  },
  {
    step: 6,
    title: 'Rewards Flow',
    description: 'Computational contributions are tracked and rewarded in real-time. Your galaxy grows.',
    icon: '❖',
    color: '#FFD54F',
    visual: 'rewards',
  },
];

function StepVisual({ step, isActive }: { step: typeof steps[0]; isActive: boolean }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central icon */}
      <motion.div
        className="relative"
        animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Outer ring */}
        <motion.div
          className="absolute -inset-16 rounded-full"
          style={{ border: `1px solid ${step.color}20` }}
          animate={isActive ? { scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute -inset-10 rounded-full"
          style={{ border: `1px solid ${step.color}30` }}
          animate={isActive ? { scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        />

        {/* Energy beams radiating outward */}
        {isActive && [...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 h-[1px] w-20 origin-left"
            style={{
              background: `linear-gradient(90deg, ${step.color}60, transparent)`,
              transform: `rotate(${i * 60}deg)`,
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}

        {/* Main icon container */}
        <motion.div
          className="w-32 h-32 rounded-2xl flex items-center justify-center relative"
          style={{
            background: `radial-gradient(circle, ${step.color}15, transparent)`,
            border: `1px solid ${step.color}30`,
            boxShadow: isActive ? `0 0 60px ${step.color}20, inset 0 0 30px ${step.color}08` : 'none',
          }}
          animate={isActive ? { rotate: [0, 2, -2, 0] } : {}}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <span className="text-6xl" style={{ color: step.color }}>
            {step.icon}
          </span>
        </motion.div>

        {/* Floating particles */}
        {isActive && [...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              background: step.color,
              top: '50%',
              left: '50%',
            }}
            animate={{
              x: [0, (Math.cos((i / 8) * Math.PI * 2)) * 80],
              y: [0, (Math.sin((i / 8) * Math.PI * 2)) * 80],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

export function StorytellingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const stepElements = gsap.utils.toArray<HTMLElement>('.story-step');

      stepElements.forEach((step, i) => {
        // Each step fades in and the previous fades slightly
        gsap.fromTo(
          step,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 75%',
              end: 'top 25%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Connection line animation
        const line = step.querySelector('.story-connector');
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 60%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Vertical energy line down center */}
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-quantum/10 to-transparent" />

        {/* Ambient glow */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-quantum/3 blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-quantum/3 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-xs font-mono text-cyan-quantum tracking-[0.3em] uppercase mb-4">
            How It Works
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-gradient-cyan">
            THE QUANTUM JOURNEY
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto text-lg">
            From activation to rewards — witness the process unfold
          </p>
        </motion.div>

        {/* Steps */}
        <div ref={stepsContainerRef} className="space-y-0">
          {steps.map((step, i) => (
            <div key={i} className="story-step relative">
              <div className={`flex items-center gap-8 md:gap-16 py-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Visual side */}
                <div className="flex-1 h-[300px] hidden md:block">
                  <StepVisual step={step} isActive={true} />
                </div>

                {/* Content side */}
                <div className="flex-1">
                  <div className="relative">
                    {/* Step number */}
                    <motion.div
                      className="inline-flex items-center gap-3 mb-6"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center font-display text-sm font-bold"
                        style={{
                          background: `${step.color}15`,
                          border: `1px solid ${step.color}40`,
                          color: step.color,
                          boxShadow: `0 0 20px ${step.color}15`,
                        }}
                      >
                        {step.step}
                      </div>
                      <div className="h-[1px] w-12" style={{ background: `linear-gradient(90deg, ${step.color}60, transparent)` }} />
                    </motion.div>

                    {/* Mobile icon */}
                    <div className="md:hidden mb-4 text-4xl" style={{ color: step.color }}>
                      {step.icon}
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold text-arctic-white tracking-wide mb-4">
                      {step.title}
                    </h3>
                    <p className="text-base text-arctic-muted/60 leading-relaxed max-w-md">
                      {step.description}
                    </p>

                    {/* Animated indicator */}
                    <motion.div
                      className="mt-6 flex items-center gap-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <motion.div
                        className="w-2 h-2 rounded-full"
                        style={{ background: step.color }}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-[10px] font-mono tracking-wider" style={{ color: step.color }}>
                        ACTIVE
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Connector line to next step */}
              {i < steps.length - 1 && (
                <div className="story-connector absolute left-1/2 -translate-x-1/2 bottom-0 w-[1px] h-16 origin-top"
                  style={{
                    background: `linear-gradient(180deg, ${step.color}40, ${steps[i + 1].color}40)`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
