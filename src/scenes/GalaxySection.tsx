'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export function GalaxySection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    canvas.width = window.innerWidth;
    canvas.height = 600;

    interface Star {
      x: number; y: number; size: number;
      color: string; orbit: number; angle: number; speed: number;
    }


    const colors = ['#00E5FF', '#7C4DFF', '#FF4FD8', '#FFD54F'];
    const stars: Star[] = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Create galaxy stars
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: 0, y: 0,
        size: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        orbit: Math.random() * 250 + 30,
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() * 0.002 + 0.001) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 7, 13, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw center planet
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 30);
      gradient.addColorStop(0, '#00E5FF');
      gradient.addColorStop(0.5, '#7C4DFF');
      gradient.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
      ctx.fill();

      // Draw orbit rings
      for (let r = 60; r <= 280; r += 55) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
        ctx.lineWidth = 0.5;
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
      }


      // Draw stars
      stars.forEach((star) => {
        star.angle += star.speed;
        star.x = centerX + Math.cos(star.angle) * star.orbit;
        star.y = centerY + Math.sin(star.angle) * star.orbit * 0.6;

        ctx.beginPath();
        ctx.fillStyle = star.color;
        ctx.globalAlpha = 0.8;
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.fillStyle = star.color;
        ctx.globalAlpha = 0.2;
        ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw connections between nearby stars
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < Math.min(i + 5, stars.length); j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.strokeStyle = stars[i].color;
            ctx.globalAlpha = (1 - dist / 80) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);


  return (
    <section className="relative min-h-screen py-32 px-6" id="galaxy">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-pink-plasma tracking-[0.3em] uppercase mb-4">
            Community Network
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-pink-plasma to-purple-quantum bg-clip-text text-transparent">
              REFERRAL GALAXY
            </span>
          </h2>
          <p className="mt-6 text-arctic-muted/50 max-w-xl mx-auto">
            Your network becomes a galaxy. Every referral becomes a star connected by energy bridges.
          </p>
        </motion.div>

        {/* Galaxy canvas */}
        <div className="relative rounded-2xl overflow-hidden border border-white/5">
          <canvas ref={canvasRef} className="w-full h-[600px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-space-black via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Referral tiers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { level: 'Level 1', reward: '10%', desc: 'Direct referrals', color: '#00E5FF' },
            { level: 'Level 2', reward: '5%', desc: 'Second generation', color: '#7C4DFF' },
            { level: 'Level 3', reward: '2.5%', desc: 'Third generation', color: '#FF4FD8' },
          ].map((tier, i) => (
            <div key={i} className="glass-card p-6 text-center">
              <p className="font-display text-sm font-bold tracking-wider" style={{ color: tier.color }}>
                {tier.level}
              </p>
              <p className="font-display text-4xl font-bold text-arctic-white mt-2">{tier.reward}</p>
              <p className="text-xs text-arctic-muted/50 mt-2">{tier.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
