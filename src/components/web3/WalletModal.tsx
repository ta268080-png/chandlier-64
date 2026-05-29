'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { useAccount, useDisconnect } from 'wagmi';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WalletModal({ isOpen, onClose }: WalletModalProps) {
  const { openConnectModal } = useConnectModal();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="glass-card w-full max-w-md p-8">
              <div className="text-center mb-8">
                <h2 className="font-display text-xl font-bold text-gradient-cyan">
                  {isConnected ? 'WALLET CONNECTED' : 'CONNECT WALLET'}
                </h2>
                <p className="text-xs text-arctic-muted/50 mt-2">
                  {isConnected
                    ? 'Your wallet is connected to the Quantum Network'
                    : 'Connect your wallet to activate quantum chips'}
                </p>
              </div>

              {isConnected ? (
                <div className="space-y-4">
                  <div className="bg-space-dark rounded-xl p-4 border border-green-500/20">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                      <div>
                        <p className="text-xs text-arctic-muted/50">Connected Address</p>
                        <p className="font-mono text-sm text-arctic-white">
                          {address?.slice(0, 6)}...{address?.slice(-4)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => { disconnect(); onClose(); }}
                    className="w-full quantum-button text-xs text-center"
                    style={{ borderColor: 'rgba(255, 79, 79, 0.3)' }}
                  >
                    DISCONNECT
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {[
                    { name: 'MetaMask', icon: '🦊' },
                    { name: 'WalletConnect', icon: '🔗' },
                    { name: 'Trust Wallet', icon: '🛡️' },
                  ].map((wallet) => (
                    <button
                      key={wallet.name}
                      onClick={() => { openConnectModal?.(); onClose(); }}
                      className="w-full flex items-center gap-4 p-4 rounded-xl bg-space-dark border border-white/5 hover:border-cyan-quantum/30 transition-all group"
                    >
                      <span className="text-2xl">{wallet.icon}</span>
                      <span className="font-mono text-sm text-arctic-white group-hover:text-cyan-quantum transition-colors">
                        {wallet.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={onClose}
                className="mt-6 w-full text-center text-xs text-arctic-muted/40 hover:text-arctic-white transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
