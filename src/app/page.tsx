'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '@/components/layout/Navigation';
import { HeroSection } from '@/scenes/HeroSection';
import { HorizontalGallerySection } from '@/scenes/HorizontalGallerySection';
import { FeatureShowcaseSection } from '@/scenes/FeatureShowcaseSection';
import { ProductCardsSection } from '@/scenes/ProductCardsSection';
import { StorytellingSection } from '@/scenes/StorytellingSection';
import { GlobalNetworkSection } from '@/scenes/GlobalNetworkSection';
import { GalaxySection } from '@/scenes/GalaxySection';
import { MagneticCTASection } from '@/scenes/MagneticCTASection';
import { RewardsSection } from '@/scenes/RewardsSection';
import { useStore } from '@/store/useStore';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { setScrollProgress, setMachineAssemblyProgress } = useStore();

  useEffect(() => {
    // Global scroll progress tracking
    ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        setMachineAssemblyProgress(Math.min(self.progress * 3, 1));
      },
    });

    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const id = anchor.getAttribute('href')?.slice(1);
        if (id) {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [setScrollProgress, setMachineAssemblyProgress]);

  return (
    <main className="relative bg-space-black">
      <Navigation />

      {/* Persistent background overlays */}
      <div className="grid-overlay" />

      {/* === HERO: Living 3D banner scene === */}
      <HeroSection />

      {/* Seamless energy transition */}
      <div className="relative h-32 -mt-16 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-space-black" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-quantum/30 to-transparent" />
      </div>

      {/* === HORIZONTAL SCROLL: System Architecture === */}
      <HorizontalGallerySection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-quantum/20 to-transparent" />
      </div>

      {/* === FEATURE SHOWCASE: Holographic panels === */}
      <FeatureShowcaseSection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-liquid/20 to-transparent" />
      </div>

      {/* === 3D PRODUCT CARDS: Flippable chips === */}
      <ProductCardsSection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-quantum/20 to-transparent" />
      </div>

      {/* === STORYTELLING: Cinematic scroll reveals === */}
      <StorytellingSection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-pink-plasma/20 to-transparent" />
      </div>

      {/* === GLOBAL NETWORK: 3D Globe === */}
      <GlobalNetworkSection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-quantum/20 to-transparent" />
      </div>

      {/* === GALAXY: Referral network === */}
      <GalaxySection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-liquid/20 to-transparent" />
      </div>

      {/* === REWARDS: Achievement system === */}
      <RewardsSection />

      {/* Transition */}
      <div className="relative h-24">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-quantum/20 to-transparent" />
      </div>

      {/* === MAGNETIC CTA: Final conversion === */}
      <MagneticCTASection />

      {/* Footer */}
      <footer className="relative py-24 px-6 border-t border-white/5">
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
                className="text-xs text-arctic-muted/40 hover:text-cyan-quantum transition-colors duration-300 font-mono"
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
