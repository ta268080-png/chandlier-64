'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export function MagneticCTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const rotateX = useTransform(y, [-50, 50], [5, -5]);
  const rotateY = useTransform(x, [-50, 50], [-5, 5]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;

    // Magnetic attraction - button follows cursor slightly
    const maxDist = 80;
    const clampedX = Math.max(-maxDist, Math.min(maxDist, distX * 0.3));
    const clampedY = Math.max(-maxDist, Math.min(maxDist, distY * 0.3));

    mouseX.set(clampedX);
    mouseY.set(clampedY);
  }, [mouseX, mouseY]);

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const handleClick = () => {
    setHasClicked(true);
    setTimeout(() => setHasClicked(false), 1000);
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-cyan-quantum/3 blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-quantum/3 blur-[100px]" />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: ['#00E5FF', '#7C4DFF', '#FF4FD8', '#FFD54F'][i % 4],
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(rgba(0,229,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }} />
      </div>

      {/* Main CTA Panel */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        className="relative max-w-3xl w-full perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          style={{ rotateX, rotateY, x, y }}
          className="relative rounded-3xl overflow-hidden preserve-3d"
        >
          {/* Glass surface */}
          <div
            className="relative p-12 md:p-16 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(10,14,26,0.9), rgba(10,14,26,0.7))',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(0,229,255,0.15)',
              boxShadow: `
                0 40px 100px rgba(0,0,0,0.5),
                0 0 60px rgba(0,229,255,0.05),
                inset 0 1px 0 rgba(255,255,255,0.05)
              `,
            }}
          >
            {/* Pulsating neon border */}
            <motion.div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                border: '1px solid transparent',
                background: 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(124,77,255,0.2), rgba(255,79,216,0.1)) border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Animated gradient lighting */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-20 pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, transparent, rgba(0,229,255,0.1), transparent, rgba(124,77,255,0.1), transparent)',
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />

            {/* Dynamic reflections based on mouse */}
            <div
              className="absolute inset-0 rounded-3xl opacity-30 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${50 + (mouseX.get() || 0) * 0.5}% ${50 + (mouseY.get() || 0) * 0.5}%, rgba(0,229,255,0.08) 0%, transparent 60%)`,
              }}
            />

            {/* Content */}
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-quantum/20 bg-cyan-quantum/5 text-xs font-mono text-cyan-quantum tracking-wider">
                  <motion.span
                    className="w-2 h-2 rounded-full bg-cyan-quantum"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  LIMITED CAPACITY REMAINING
                </span>
              </motion.div>

              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-arctic-white tracking-tight leading-tight">
                Ready to Join the
                <br />
                <span className="text-gradient-cyan">Quantum Network?</span>
              </h2>

              <p className="mt-6 text-base md:text-lg text-arctic-muted/50 max-w-lg mx-auto leading-relaxed">
                Connect your wallet, activate your first silicon chip, and start earning quantum computational rewards.
              </p>

              {/* Main CTA button - magnetic */}
              <div className="mt-10 flex justify-center">
                <motion.button
                  ref={buttonRef}
                  className="relative px-10 py-5 rounded-2xl font-display text-base font-bold tracking-wider overflow-hidden group"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(124,77,255,0.15))',
                    border: '1px solid rgba(0,229,255,0.5)',
                    color: '#F5F9FF',
                    boxShadow: isHovered
                      ? '0 0 40px rgba(0,229,255,0.3), 0 0 80px rgba(0,229,255,0.1)'
                      : '0 0 20px rgba(0,229,255,0.15)',
                  }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onClick={handleClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Light burst on click */}
                  {hasClicked && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.4), transparent)' }}
                      initial={{ scale: 0, opacity: 1 }}
                      animate={{ scale: 3, opacity: 0 }}
                      transition={{ duration: 0.8 }}
                    />
                  )}

                  {/* Sweep effect */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.15), transparent)',
                    }}
                    animate={isHovered ? { x: ['-100%', '100%'] } : {}}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
                  />

                  <span className="relative z-10 flex items-center gap-3">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    ACTIVATE NETWORK
                  </span>
                </motion.button>
              </div>

              {/* Sub-links */}
              <div className="mt-8 flex items-center justify-center gap-6">
                <a href="#" className="text-xs font-mono text-arctic-muted/40 hover:text-cyan-quantum transition-colors tracking-wider">
                  VIEW DOCS
                </a>
                <span className="w-1 h-1 rounded-full bg-arctic-muted/20" />
                <a href="#" className="text-xs font-mono text-arctic-muted/40 hover:text-cyan-quantum transition-colors tracking-wider">
                  JOIN DISCORD
                </a>
                <span className="w-1 h-1 rounded-full bg-arctic-muted/20" />
                <a href="#" className="text-xs font-mono text-arctic-muted/40 hover:text-cyan-quantum transition-colors tracking-wider">
                  WHITEPAPER
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
