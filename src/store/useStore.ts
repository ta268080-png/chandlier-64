'use client';

import { create } from 'zustand';
import type { User, QuantumChip, Transaction, Notification } from '@/types';

interface AppState {
  // UI State
  isLoading: boolean;
  currentSection: number;
  scrollProgress: number;
  isMobileMenuOpen: boolean;
  isDashboardOpen: boolean;
  activeModule: string | null;
  
  // 3D Scene State
  machineAssemblyProgress: number;
  energyLevel: number;
  cameraPosition: [number, number, number];
  
  // User State
  user: User | null;
  isWalletConnected: boolean;
  walletAddress: string | null;
  
  // Data State
  chips: QuantumChip[];
  transactions: Transaction[];
  notifications: Notification[];
  networkNodes: number;
  
  // Actions
  setLoading: (loading: boolean) => void;
  setCurrentSection: (section: number) => void;
  setScrollProgress: (progress: number) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setDashboardOpen: (open: boolean) => void;
  setActiveModule: (module: string | null) => void;
  setMachineAssemblyProgress: (progress: number) => void;
  setEnergyLevel: (level: number) => void;
  setCameraPosition: (position: [number, number, number]) => void;
  setUser: (user: User | null) => void;
  setWalletConnected: (connected: boolean) => void;
  setWalletAddress: (address: string | null) => void;
  addTransaction: (transaction: Transaction) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
}

export const useStore = create<AppState>((set) => ({
  // UI State
  isLoading: true,
  currentSection: 0,
  scrollProgress: 0,
  isMobileMenuOpen: false,
  isDashboardOpen: false,
  activeModule: null,
  
  // 3D Scene State
  machineAssemblyProgress: 0,
  energyLevel: 0,
  cameraPosition: [0, 0, 8],
  
  // User State
  user: null,
  isWalletConnected: false,
  walletAddress: null,
  
  // Data State
  chips: [],
  transactions: [],
  notifications: [],
  networkNodes: 2847,
  
  // Actions
  setLoading: (loading) => set({ isLoading: loading }),
  setCurrentSection: (section) => set({ currentSection: section }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setDashboardOpen: (open) => set({ isDashboardOpen: open }),
  setActiveModule: (module) => set({ activeModule: module }),
  setMachineAssemblyProgress: (progress) => set({ machineAssemblyProgress: progress }),
  setEnergyLevel: (level) => set({ energyLevel: level }),
  setCameraPosition: (position) => set({ cameraPosition: position }),
  setUser: (user) => set({ user }),
  setWalletConnected: (connected) => set({ isWalletConnected: connected }),
  setWalletAddress: (address) => set({ walletAddress: address }),
  addTransaction: (transaction) =>
    set((state) => ({ transactions: [transaction, ...state.transactions] })),
  addNotification: (notification) =>
    set((state) => ({ notifications: [notification, ...state.notifications] })),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
}));
