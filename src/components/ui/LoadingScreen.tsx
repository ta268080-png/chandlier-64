'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 500);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9999] bg-space-black flex flex-col items-center justify-center"
        >
          {/* Logo animation */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 border-2 border-cyan-quantum/30 rounded-xl animate-spin-slow" />
              <div className="absolute inset-2 border border-purple-quantum/30 rounded-lg animate-spin-slow" style={{ animationDirection: 'reverse' }} />
              <div className="absolute inset-4 bg-gradient-to-br from-cyan-quantum/20 to-purple-quantum/20 rounded-md flex items-center justify-center">
                <div className="w-4 h-4 bg-cyan-quantum rounded-sm animate-pulse" />
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-2xl font-bold text-gradient-cyan mb-2"
          >
            CHANDELIER-64
          </motion.h1>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xs font-mono text-arctic-muted/40 tracking-[0.3em] mb-12"
          >
            INITIALIZING QUANTUM CORE
          </motion.p>

          {/* Progress bar */}
          <div className="w-64">
            <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-quantum to-purple-quantum rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-right mt-2 text-[10px] font-mono text-arctic-muted/30">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
