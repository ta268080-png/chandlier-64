'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const navLinks = [
  { name: 'SYSTEM', href: '#system' },
  { name: 'NETWORK', href: '#network' },
  { name: 'CHIPS', href: '#chips' },
  { name: 'GALAXY', href: '#galaxy' },
  { name: 'DASHBOARD', href: '/dashboard' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { isMobileMenuOpen, setMobileMenuOpen } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-panel border-b border-cyan-quantum/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-quantum to-purple-quantum rounded-lg opacity-20" />
            <div className="absolute inset-[2px] bg-space-black rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-cyan-quantum rounded-sm animate-spin-slow" />
            </div>
          </div>
          <div>
            <h1 className="font-display text-sm font-bold tracking-widest text-gradient-cyan">
              CHANDELIER-64
            </h1>
            <p className="text-[9px] tracking-[0.3em] text-arctic-muted/50 uppercase">
              Quantum Network
            </p>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-xs font-display font-medium tracking-wider text-arctic-muted/70 hover:text-cyan-quantum transition-colors relative group"
              whileHover={{ y: -1 }}
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-cyan-quantum group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </div>

        {/* Wallet Connect */}
        <div className="hidden lg:flex items-center gap-4">
          <ConnectButton.Custom>
            {({ account, chain, openConnectModal, mounted }) => {
              const connected = mounted && account && chain;
              return (
                <button
                  onClick={openConnectModal}
                  className="quantum-button quantum-button-primary text-xs"
                >
                  {connected ? (
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      {account.displayName}
                    </span>
                  ) : (
                    'CONNECT WALLET'
                  )}
                </button>
              );
            }}
          </ConnectButton.Custom>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          <motion.span
            animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1px] bg-cyan-quantum"
          />
          <motion.span
            animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-4 h-[1px] bg-cyan-quantum"
          />
          <motion.span
            animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1px] bg-cyan-quantum"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-panel border-t border-cyan-quantum/10"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="font-display text-sm tracking-wider text-arctic-muted/70 hover:text-cyan-quantum py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <div className="pt-4 border-t border-cyan-quantum/10">
                <button className="quantum-button quantum-button-primary w-full text-xs">
                  CONNECT WALLET
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
