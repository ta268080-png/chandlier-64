'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/layout/Navigation';
import { SceneCanvas } from '@/components/three/SceneCanvas';
import { QuantumMachine } from '@/components/three/QuantumMachine';

const modules = [
  { id: 'earnings', title: 'Earnings', value: '2.847 ETH', change: 12.5, icon: '◎', color: '#00E5FF' },
  { id: 'packages', title: 'Active Chips', value: '3', change: 0, icon: '◈', color: '#7C4DFF' },
  { id: 'referrals', title: 'Referrals', value: '24', change: 8.3, icon: '⬡', color: '#FF4FD8' },
  { id: 'wallet', title: 'Wallet', value: '4.2 ETH', change: 3.1, icon: '◇', color: '#FFD54F' },
  { id: 'withdrawals', title: 'Withdrawn', value: '1.5 ETH', change: 0, icon: '⟐', color: '#00E5FF' },
  { id: 'rewards', title: 'Rewards', value: '5/12', change: 16.6, icon: '✦', color: '#FFD54F' },
];


const transactions = [
  { id: '1', type: 'earning', amount: '+0.042 ETH', time: '2 hours ago', status: 'confirmed' },
  { id: '2', type: 'referral_bonus', amount: '+0.01 ETH', time: '5 hours ago', status: 'confirmed' },
  { id: '3', type: 'purchase', amount: '-0.5 ETH', time: '1 day ago', status: 'confirmed' },
  { id: '4', type: 'withdrawal', amount: '-0.2 ETH', time: '2 days ago', status: 'pending' },
  { id: '5', type: 'earning', amount: '+0.038 ETH', time: '3 days ago', status: 'confirmed' },
];

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-space-black">
      <Navigation />

      {/* Dashboard content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="font-display text-3xl font-bold text-gradient-cyan">
              MISSION CONTROL
            </h1>
            <p className="mt-2 text-sm text-arctic-muted/50">
              Quantum Core Status: <span className="text-green-400">Active</span>
            </p>
          </motion.div>


          {/* Central machine + orbiting modules */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left modules */}
            <div className="space-y-4">
              {modules.slice(0, 3).map((mod, i) => (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setActiveModule(mod.id)}
                  className={`glass-card p-5 cursor-pointer transition-all ${
                    activeModule === mod.id ? 'ring-1' : ''
                  }`}
                  style={{
                    ringColor: activeModule === mod.id ? mod.color : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg border"
                        style={{
                          borderColor: `${mod.color}33`,
                          backgroundColor: `${mod.color}0D`,
                          color: mod.color,
                        }}
                      >
                        {mod.icon}
                      </div>
                      <div>
                        <p className="text-xs text-arctic-muted/50 uppercase tracking-wider">{mod.title}</p>
                        <p className="font-display text-lg font-bold text-arctic-white">{mod.value}</p>
                      </div>
                    </div>
                    {mod.change > 0 && (
                      <span className="text-xs text-green-400 font-mono">+{mod.change}%</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Center - Quantum Core */}
            <div className="h-[400px] lg:h-auto relative">
              <SceneCanvas camera={{ position: [0, 0, 6], fov: 50 }} enablePostProcessing={false}>
                <QuantumMachine />
              </SceneCanvas>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-panel rounded-full px-4 py-2">
                <p className="text-[10px] font-mono text-cyan-quantum tracking-wider">
                  CORE ENERGY: 847.3 kW
                </p>
              </div>
            </div>


            {/* Right modules */}
            <div className="space-y-4">
              {modules.slice(3).map((mod, i) => (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setActiveModule(mod.id)}
                  className={`glass-card p-5 cursor-pointer transition-all ${
                    activeModule === mod.id ? 'ring-1' : ''
                  }`}
                  style={{
                    ringColor: activeModule === mod.id ? mod.color : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg border"
                        style={{
                          borderColor: `${mod.color}33`,
                          backgroundColor: `${mod.color}0D`,
                          color: mod.color,
                        }}
                      >
                        {mod.icon}
                      </div>
                      <div>
                        <p className="text-xs text-arctic-muted/50 uppercase tracking-wider">{mod.title}</p>
                        <p className="font-display text-lg font-bold text-arctic-white">{mod.value}</p>
                      </div>
                    </div>
                    {mod.change > 0 && (
                      <span className="text-xs text-green-400 font-mono">+{mod.change}%</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>


          {/* Transaction history */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h2 className="font-display text-lg font-bold text-arctic-white mb-6 tracking-wider">
              TRANSACTION HISTORY
            </h2>
            <div className="glass-card overflow-hidden">
              <div className="divide-y divide-white/5">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        tx.type === 'earning' || tx.type === 'referral_bonus' ? 'bg-green-400' :
                        tx.type === 'purchase' ? 'bg-purple-quantum' : 'bg-gold-liquid'
                      }`} />
                      <div>
                        <p className="text-sm text-arctic-white capitalize">
                          {tx.type.replace('_', ' ')}
                        </p>
                        <p className="text-xs text-arctic-muted/40">{tx.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-mono font-bold ${
                        tx.amount.startsWith('+') ? 'text-green-400' : 'text-arctic-muted/70'
                      }`}>
                        {tx.amount}
                      </p>
                      <p className={`text-[10px] uppercase tracking-wider ${
                        tx.status === 'confirmed' ? 'text-green-400/60' : 'text-gold-liquid/60'
                      }`}>
                        {tx.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
