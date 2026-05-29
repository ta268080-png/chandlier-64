'use client';

import { motion } from 'framer-motion';
import { SceneCanvas } from '@/components/three/SceneCanvas';
import { Globe } from '@/components/three/Globe';

export function GlobalNetworkSection() {
  return (
    <section className="relative min-h-screen py-32 px-6" id="globe">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-cyan-quantum tracking-[0.3em] uppercase mb-4">
            Global Infrastructure
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-cyan">
            GLOBAL NETWORK
          </h2>

          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto">
            Real-time visualization of all connected quantum nodes across the planet
          </p>
        </motion.div>

        {/* Globe */}
        <div className="h-[600px] relative">
          <SceneCanvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Globe />
          </SceneCanvas>
        </div>

        {/* Network stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { label: 'Active Nodes', value: '2,847', color: '#00E5FF' },
            { label: 'Countries', value: '94', color: '#7C4DFF' },
            { label: 'Total Power', value: '847 PH/s', color: '#FFD54F' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-3xl font-bold" style={{ color: stat.color }}>
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-mono text-arctic-muted/40 tracking-wider uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
