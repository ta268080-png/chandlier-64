// Core types for Chandelier-64 Quantum Network

export interface QuantumChip {
  id: string;
  name: string;
  tier: 'nano' | 'embedded' | 'cognitive' | 'neural';
  price: number;
  currency: 'ETH' | 'USDT';
  hashPower: number;
  energyOutput: number;
  description: string;
  features: string[];
  color: string;
  glowColor: string;
  modelPath: string;
}

export interface User {
  id: string;
  address: string;
  username?: string;
  email?: string;
  avatar?: string;
  level: number;
  totalEarnings: number;
  activeChips: number;
  referralCode: string;
  referredBy?: string;
  kycVerified: boolean;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  type: 'purchase' | 'earning' | 'withdrawal' | 'referral_bonus';
  amount: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'failed';
  txHash?: string;
  timestamp: Date;
  userId: string;
}

export interface NetworkNode {
  id: string;
  position: [number, number, number];
  connections: string[];
  level: number;
  active: boolean;
}

export interface DashboardModule {
  id: string;
  title: string;
  icon: string;
  value: string | number;
  change?: number;
  color: string;
}

export interface Referral {
  id: string;
  userId: string;
  referredUserId: string;
  level: number;
  earnings: number;
  timestamp: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
  reward: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  timestamp: Date;
}

export interface AdminStats {
  totalUsers: number;
  totalRevenue: number;
  activeChips: number;
  networkHashPower: number;
  pendingKyc: number;
  pendingWithdrawals: number;
}
