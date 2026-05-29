'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SceneCanvas } from '@/components/three/SceneCanvas';
import { QuantumChip3D } from '@/components/three/QuantumChip3D';

const chips = [
  {
    id: 'nano',
    name: 'Nano Silicon Chip',
    tier: 'nano' as const,
    price: '0.1 ETH',
    hashPower: '100 GH/s',
    energyOutput: '2.4 kW',
    description: 'Entry-level quantum processing unit for network participants',
    features: ['Basic quantum entanglement', 'Standard energy output', '24/7 network access', 'Monthly rewards'],
    color: '#00E5FF',
  },
  {
    id: 'embedded',
    name: 'Embedded Silicon Chip',
    tier: 'embedded' as const,
    price: '0.5 ETH',
    hashPower: '500 GH/s',
    energyOutput: '12 kW',
    description: 'Mid-tier processor with enhanced coherence and output',
    features: ['Enhanced entanglement', 'Amplified energy output', 'Priority processing', 'Weekly rewards', 'Referral boost x2'],
    color: '#7C4DFF',
  },
  {
    id: 'cognitive',
    name: 'Cognitive Silicon Chip',
    tier: 'cognitive' as const,
    price: '2.0 ETH',
    hashPower: '2 TH/s',
    energyOutput: '48 kW',
    description: 'Advanced cognitive processor with neural pathways',
    features: ['Neural pathway integration', 'Maximum coherence', 'Direct core access', 'Daily rewards', 'Referral boost x5', 'Governance rights'],
    color: '#FF4FD8',
  },
  {
    id: 'neural',
    name: 'Neural Quantum Core',
    tier: 'neural' as const,
    price: '10.0 ETH',
    hashPower: '10 TH/s',
    energyOutput: '240 kW',
    description: 'Ultimate quantum core with full network integration',
    features: ['Full quantum integration', 'Unlimited coherence', 'Machine core access', 'Real-time rewards', 'Referral boost x10', 'Full governance', 'VIP benefits'],
    color: '#FFD54F',
  },
];

export function ChipProductsSection() {
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);

  return (
    <section className="relative min-h-screen py-32 px-6" id="chips">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs font-mono text-gold-liquid tracking-[0.3em] uppercase mb-4">
            Hardware Modules
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-gold">
            QUANTUM SILICON CHIPS
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto">
            Select your processing unit and connect to the Quantum Machine
          </p>
        </motion.div>

        {/* 3D Chip grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {chips.map((chip, i) => (
            <motion.div
              key={chip.id}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div
                className={`relative glass-card overflow-hidden transition-all duration-500 ${
                  selectedChip === chip.id ? 'ring-2' : ''
                }`}
                style={{
                  borderColor: hoveredChip === chip.id ? chip.color : undefined,
                  boxShadow: hoveredChip === chip.id ? `0 0 40px ${chip.color}33` : undefined,
                  ringColor: chip.color,
                }}
              >
                {/* 3D Chip Viewer */}
                <div className="h-48 relative">
                  <SceneCanvas
                    camera={{ position: [0, 1.5, 3], fov: 35 }}
                    enablePostProcessing={false}
                  >
                    <QuantumChip3D
                      tier={chip.tier}
                      onHover={(h) => setHoveredChip(h ? chip.id : null)}
                      onClick={() => setSelectedChip(chip.id)}
                    />
                  </SceneCanvas>
                  
                  {/* Tier badge */}
                  <div
                    className="absolute top-3 left-3 px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider"
                    style={{
                      backgroundColor: `${chip.color}1A`,
                      color: chip.color,
                      border: `1px solid ${chip.color}33`,
                    }}
                  >
                    {chip.tier}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-display text-base font-bold text-arctic-white mb-2">
                    {chip.name}
                  </h3>
                  <p className="text-xs text-arctic-muted/50 mb-4">
                    {chip.description}
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-space-dark rounded-lg p-3">
                      <p className="text-[10px] text-arctic-muted/40 uppercase tracking-wider">Hash Power</p>
                      <p className="text-sm font-mono font-bold" style={{ color: chip.color }}>
                        {chip.hashPower}
                      </p>
                    </div>
                    <div className="bg-space-dark rounded-lg p-3">
                      <p className="text-[10px] text-arctic-muted/40 uppercase tracking-wider">Energy</p>
                      <p className="text-sm font-mono font-bold" style={{ color: chip.color }}>
                        {chip.energyOutput}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {chip.features.slice(0, 4).map((feature, fi) => (
                      <div key={fi} className="flex items-center gap-2">
                        <div
                          className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: chip.color }}
                        />
                        <span className="text-xs text-arctic-muted/60">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div>
                      <p className="text-[10px] text-arctic-muted/40 uppercase">Price</p>
                      <p className="text-lg font-display font-bold" style={{ color: chip.color }}>
                        {chip.price}
                      </p>
                    </div>
                    <button
                      className="quantum-button text-xs"
                      style={{
                        borderColor: `${chip.color}66`,
                        background: `linear-gradient(135deg, ${chip.color}1A, ${chip.color}0D)`,
                      }}
                    >
                      ACTIVATE
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
