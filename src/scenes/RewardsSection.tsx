'use client';

import { motion } from 'framer-motion';

const rewards = [
  { title: 'Pioneer', desc: 'First chip activation', reward: '0.01 ETH', icon: '◇', color: '#00E5FF', unlocked: true },
  { title: 'Conductor', desc: '5 referrals activated', reward: '0.05 ETH', icon: '◆', color: '#7C4DFF', unlocked: true },
  { title: 'Architect', desc: '10 TH/s total hash power', reward: '0.2 ETH', icon: '⬡', color: '#FF4FD8', unlocked: false },
  { title: 'Oracle', desc: '50 referrals in network', reward: '1.0 ETH', icon: '✦', color: '#FFD54F', unlocked: false },
  { title: 'Quantum Lord', desc: 'Neural Core + 100 referrals', reward: '5.0 ETH', icon: '❖', color: '#00E5FF', unlocked: false },
  { title: 'Singularity', desc: 'Top 10 network contributor', reward: '10.0 ETH', icon: '⟐', color: '#FFD54F', unlocked: false },
];

export function RewardsSection() {
  return (
    <section className="relative min-h-screen py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-xs font-mono text-gold-liquid tracking-[0.3em] uppercase mb-4">
            Achievement System
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-gold">
            REWARDS ECOSYSTEM
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto">
            Unlock crystal achievements as you grow your quantum network
          </p>
        </motion.div>

        {/* Rewards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className={`glass-card p-6 relative overflow-hidden ${!reward.unlocked ? 'opacity-60' : ''}`}>
                {/* Background glow */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity"
                  style={{ backgroundColor: reward.color }}
                />

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl border shrink-0"
                    style={{
                      borderColor: `${reward.color}33`,
                      backgroundColor: `${reward.color}0D`,
                      color: reward.color,
                    }}
                  >
                    {reward.icon}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-bold text-arctic-white">
                        {reward.title}
                      </h3>
                      {reward.unlocked && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 font-mono">
                          UNLOCKED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-arctic-muted/50 mt-1">{reward.desc}</p>
                    <p className="font-mono text-sm font-bold mt-2" style={{ color: reward.color }}>
                      {reward.reward}
                    </p>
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
