'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface ProductCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  cta: string;
  color: string;
  icon: string;
  price: string;
}

const products: ProductCard[] = [
  {
    id: 'nano',
    title: 'Nano Silicon Chip',
    subtitle: 'Entry Level',
    description: 'Entry-level quantum processing unit for network participants',
    features: ['Basic quantum entanglement', 'Standard energy output', '24/7 network access', 'Monthly rewards'],
    cta: 'ACTIVATE',
    color: '#00E5FF',
    icon: '⬡',
    price: '0.1 ETH',
  },
  {
    id: 'embedded',
    title: 'Embedded Silicon Chip',
    subtitle: 'Mid Tier',
    description: 'Mid-tier processor with enhanced coherence and amplified output',
    features: ['Enhanced entanglement', 'Amplified energy output', 'Priority processing', 'Weekly rewards'],
    cta: 'ACTIVATE',
    color: '#7C4DFF',
    icon: '◈',
    price: '0.5 ETH',
  },
  {
    id: 'cognitive',
    title: 'Cognitive Silicon Chip',
    subtitle: 'Advanced',
    description: 'Advanced cognitive processor with neural pathway integration',
    features: ['Neural pathway integration', 'Maximum coherence', 'Direct core access', 'Daily rewards'],
    cta: 'ACTIVATE',
    color: '#FF4FD8',
    icon: '❖',
    price: '2.0 ETH',
  },
  {
    id: 'neural',
    title: 'Neural Quantum Core',
    subtitle: 'Ultimate',
    description: 'Ultimate quantum core with full network integration and governance',
    features: ['Full quantum integration', 'Unlimited coherence', 'Machine core access', 'Real-time rewards'],
    cta: 'ACTIVATE',
    color: '#FFD54F',
    icon: '✦',
    price: '10.0 ETH',
  },
];

function FlippableCard({ product, index }: { product: ProductCard; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-50px' }}
      className="perspective-1000 h-[520px]"
    >
      <div
        ref={cardRef}
        className="relative w-full h-full cursor-pointer preserve-3d"
        style={{
          transform: `rotateY(${isFlipped ? 180 : mousePos.x}deg) rotateX(${isFlipped ? 0 : mousePos.y}deg) translateZ(${isHovered ? 30 : 0}px)`,
          transition: isFlipped ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'transform 0.15s ease-out',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden"
          style={{
            background: `linear-gradient(135deg, rgba(10,14,26,0.95), rgba(10,14,26,0.8))`,
            border: `1px solid ${isHovered ? product.color : 'rgba(255,255,255,0.08)'}`,
            boxShadow: isHovered
              ? `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${product.color}20, inset 0 1px 0 rgba(255,255,255,0.05)`
              : '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)',
            backdropFilter: 'blur(20px)',
            transition: 'border-color 0.3s, box-shadow 0.3s',
          }}
        >
          {/* Neon edge glow */}
          <div
            className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500"
            style={{
              opacity: isHovered ? 0.15 : 0,
              background: `linear-gradient(135deg, ${product.color}20, transparent 60%)`,
            }}
          />

          {/* Floating particles around card */}
          {isHovered && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full"
                  style={{ background: product.color }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 0.8, 0],
                    scale: [0, 1, 0],
                    x: [0, (Math.random() - 0.5) * 80],
                    y: [0, -Math.random() * 60 - 20],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${70 + Math.random() * 20}%`,
                    background: product.color,
                  }}
                />
              ))}
            </>
          )}

          {/* Card content - Front */}
          <div className="relative h-full flex flex-col p-6">
            {/* Tier badge */}
            <div className="flex justify-between items-start">
              <div
                className="px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider"
                style={{
                  background: `${product.color}15`,
                  color: product.color,
                  border: `1px solid ${product.color}30`,
                }}
              >
                {product.subtitle}
              </div>
              <div className="text-2xl" style={{ color: product.color }}>
                {product.icon}
              </div>
            </div>

            {/* Icon display */}
            <div className="flex-1 flex items-center justify-center">
              <motion.div
                animate={isHovered ? { scale: 1.1, rotate: [0, 5, -5, 0] } : { scale: 1 }}
                transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
                className="w-24 h-24 rounded-2xl flex items-center justify-center relative"
                style={{
                  background: `radial-gradient(circle, ${product.color}20, transparent)`,
                  boxShadow: isHovered ? `0 0 60px ${product.color}30` : 'none',
                }}
              >
                <span className="text-5xl" style={{ color: product.color }}>{product.icon}</span>
                {/* Light trail */}
                {isHovered && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      border: `1px solid ${product.color}40`,
                    }}
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            </div>

            {/* Title & Description */}
            <div className="mt-auto">
              <h3 className="font-display text-lg font-bold text-arctic-white tracking-wide">
                {product.title}
              </h3>
              <p className="text-sm text-arctic-muted/50 mt-2 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="mt-4 flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <p className="text-[10px] text-arctic-muted/40 uppercase tracking-wider font-mono">Price</p>
                  <p className="text-xl font-display font-bold" style={{ color: product.color }}>
                    {product.price}
                  </p>
                </div>
                <div className="text-[10px] font-mono text-arctic-muted/30 tracking-wider">
                  TAP TO FLIP →
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden"
          style={{
            transform: 'rotateY(180deg)',
            background: `linear-gradient(135deg, rgba(10,14,26,0.98), rgba(10,14,26,0.9))`,
            border: `1px solid ${product.color}50`,
            boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${product.color}15`,
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Background accent */}
          <div
            className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10"
            style={{ background: product.color }}
          />

          <div className="relative h-full flex flex-col p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                style={{ background: `${product.color}15`, color: product.color }}>
                {product.icon}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-arctic-white">
                  {product.title}
                </h3>
                <p className="text-[10px] text-arctic-muted/40 font-mono">{product.subtitle} TIER</p>
              </div>
            </div>

            {/* Features list */}
            <div className="flex-1 space-y-3">
              <p className="text-[10px] font-mono text-arctic-muted/50 tracking-wider uppercase mb-3">
                FEATURES
              </p>
              {product.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isFlipped ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: product.color }} />
                  <span className="text-sm text-arctic-muted/70">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <button
              className="mt-6 w-full py-3 rounded-xl font-display text-sm font-bold tracking-wider transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: `linear-gradient(135deg, ${product.color}30, ${product.color}10)`,
                border: `1px solid ${product.color}60`,
                color: product.color,
                boxShadow: `0 0 20px ${product.color}20`,
              }}
            >
              {product.cta}
            </button>

            <p className="text-[10px] font-mono text-arctic-muted/30 tracking-wider text-center mt-3">
              TAP TO FLIP BACK
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductCardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6" id="chips">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-quantum/3 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-quantum/3 blur-3xl" />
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
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.3em' }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-gold-liquid uppercase mb-4"
          >
            Hardware Modules
          </motion.p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-gradient-gold">
            QUANTUM SILICON CHIPS
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto text-lg">
            Select your processing unit and connect to the Quantum Machine
          </p>
        </motion.div>

        {/* 3D Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <FlippableCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
