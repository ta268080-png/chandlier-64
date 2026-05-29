'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '@/components/layout/Navigation';
import { HeroSection } from '@/scenes/HeroSection';
import { AssemblySection } from '@/scenes/AssemblySection';
import { EnergyNetworkSection } from '@/scenes/EnergyNetworkSection';
import { ChipProductsSection } from '@/scenes/ChipProductsSection';
import { GlobalNetworkSection } from '@/scenes/GlobalNetworkSection';
import { GalaxySection } from '@/scenes/GalaxySection';
import { RewardsSection } from '@/scenes/RewardsSection';
import { useStore } from '@/store/useStore';

gsap.registerPlugin(ScrollTrigger);


export default function Home() {
  const { setScrollProgress, setMachineAssemblyProgress } = useStore();

  useEffect(() => {
    // Global scroll progress
    ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        setMachineAssemblyProgress(Math.min(self.progress * 3, 1));
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [setScrollProgress, setMachineAssemblyProgress]);

  return (
    <main className="relative">
      <Navigation />
      <div className="grid-overlay" />
      <HeroSection />
      <div className="energy-line" />
      <AssemblySection />
      <div className="energy-line" />
      <EnergyNetworkSection />
      <div className="energy-line" />
      <ChipProductsSection />
      <div className="energy-line" />
      <GlobalNetworkSection />
      <div className="energy-line" />
      <GalaxySection />
      <div className="energy-line" />
      <RewardsSection />

      {/* Footer */}
      <footer className="relative py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <div className="font-display text-2xl font-bold text-gradient-cyan mb-4">
            CHANDELIER-64
          </div>
          <p className="text-xs text-arctic-muted/40 font-mono tracking-wider">
            QUANTUM INFRASTRUCTURE FOR THE NEXT GENERATION
          </p>
          <div className="mt-8 flex justify-center gap-6">
            {['Twitter', 'Discord', 'Telegram', 'GitHub'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-arctic-muted/40 hover:text-cyan-quantum transition-colors font-mono"
              >
                {social}
              </a>
            ))}
          </div>
          <p className="mt-8 text-[10px] text-arctic-muted/20">
            &copy; 2024 Chandelier-64 Quantum Network. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
