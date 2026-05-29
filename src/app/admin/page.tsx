'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/layout/Navigation';

const stats = [
  { label: 'Total Users', value: '12,847', change: '+342 this week', color: '#00E5FF' },
  { label: 'Total Revenue', value: '847.3 ETH', change: '+23.4 ETH today', color: '#FFD54F' },
  { label: 'Active Chips', value: '8,294', change: '96.2% active', color: '#7C4DFF' },
  { label: 'Network Hash', value: '2.4 PH/s', change: '+8.3% growth', color: '#FF4FD8' },
  { label: 'Pending KYC', value: '47', change: 'Requires action', color: '#FFD54F' },
  { label: 'Pending Withdrawals', value: '12', change: '0.84 ETH total', color: '#00E5FF' },
];

const sidebarItems = [
  { id: 'overview', label: 'Overview', icon: '◎' },
  { id: 'users', label: 'Users', icon: '⬡' },
  { id: 'packages', label: 'Packages', icon: '◈' },
  { id: 'wallets', label: 'Wallets', icon: '◇' },
  { id: 'kyc', label: 'KYC', icon: '⟐' },
  { id: 'rewards', label: 'Rewards', icon: '✦' },
  { id: 'analytics', label: 'Analytics', icon: '◆' },
  { id: 'blockchain', label: 'Blockchain', icon: '❖' },
  { id: 'support', label: 'Support', icon: '⊕' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];


const recentUsers = [
  { id: '1', address: '0x1234...5678', chips: 2, earnings: '0.34 ETH', status: 'active' },
  { id: '2', address: '0xabcd...ef01', chips: 1, earnings: '0.12 ETH', status: 'active' },
  { id: '3', address: '0x9876...5432', chips: 3, earnings: '1.24 ETH', status: 'pending_kyc' },
  { id: '4', address: '0xfedc...ba98', chips: 1, earnings: '0.05 ETH', status: 'active' },
  { id: '5', address: '0x5555...1111', chips: 4, earnings: '2.10 ETH', status: 'suspended' },
];

export default function AdminPanel() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="min-h-screen bg-space-black">
      <Navigation />

      <div className="pt-20 flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 min-h-screen border-r border-white/5 p-4 pt-8">
          <div className="mb-8">
            <p className="text-[10px] font-mono text-cyan-quantum tracking-[0.3em] uppercase">
              Admin Panel
            </p>
          </div>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${
                  activeSection === item.id
                    ? 'bg-cyan-quantum/10 text-cyan-quantum border border-cyan-quantum/20'
                    : 'text-arctic-muted/50 hover:text-arctic-white hover:bg-white/5'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span className="font-mono tracking-wider text-xs">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>


        {/* Main content */}
        <main className="flex-1 p-8">
          {/* Stats grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5"
              >
                <p className="text-xs text-arctic-muted/40 uppercase tracking-wider font-mono">
                  {stat.label}
                </p>
                <p className="font-display text-2xl font-bold mt-2" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="text-xs text-arctic-muted/40 mt-1">{stat.change}</p>
              </motion.div>
            ))}
          </div>

          {/* Users table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card overflow-hidden"
          >
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold tracking-wider">RECENT USERS</h3>
              <button className="text-xs text-cyan-quantum font-mono hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-[10px] font-mono text-arctic-muted/40 uppercase tracking-wider p-4">Address</th>
                    <th className="text-left text-[10px] font-mono text-arctic-muted/40 uppercase tracking-wider p-4">Chips</th>
                    <th className="text-left text-[10px] font-mono text-arctic-muted/40 uppercase tracking-wider p-4">Earnings</th>
                    <th className="text-left text-[10px] font-mono text-arctic-muted/40 uppercase tracking-wider p-4">Status</th>
                    <th className="text-left text-[10px] font-mono text-arctic-muted/40 uppercase tracking-wider p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="border-b border-white/[0.02] hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-sm text-arctic-white">{user.address}</td>
                      <td className="p-4 text-sm text-arctic-muted/70">{user.chips}</td>
                      <td className="p-4 font-mono text-sm text-green-400">{user.earnings}</td>
                      <td className="p-4">
                        <span className={`text-[10px] px-2 py-1 rounded font-mono uppercase ${
                          user.status === 'active' ? 'bg-green-500/20 text-green-400' :
                          user.status === 'pending_kyc' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {user.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="text-xs text-cyan-quantum hover:underline font-mono">Manage</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
