import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/scenes/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyan: {
          quantum: '#00E5FF',
          glow: '#00E5FF33',
          deep: '#00B8D4',
        },
        purple: {
          quantum: '#7C4DFF',
          glow: '#7C4DFF33',
          deep: '#651FFF',
        },
        pink: {
          plasma: '#FF4FD8',
          glow: '#FF4FD833',
        },
        gold: {
          liquid: '#FFD54F',
          glow: '#FFD54F33',
          deep: '#FFCA28',
        },
        space: {
          black: '#05070D',
          dark: '#0A0E1A',
          mid: '#111827',
          light: '#1F2937',
        },
        arctic: {
          white: '#F5F9FF',
          muted: '#E2E8F0',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'energy-flow': 'energyFlow 3s linear infinite',
        'scan-line': 'scanLine 6s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { opacity: '0.4', filter: 'brightness(1)' },
          '100%': { opacity: '1', filter: 'brightness(1.3)' },
        },
        energyFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'energy-beam': 'linear-gradient(90deg, transparent, #00E5FF, transparent)',
      },
      boxShadow: {
        'quantum': '0 0 30px rgba(0, 229, 255, 0.3), 0 0 60px rgba(0, 229, 255, 0.1)',
        'quantum-lg': '0 0 60px rgba(0, 229, 255, 0.4), 0 0 120px rgba(0, 229, 255, 0.2)',
        'purple-glow': '0 0 30px rgba(124, 77, 255, 0.3), 0 0 60px rgba(124, 77, 255, 0.1)',
        'gold-glow': '0 0 30px rgba(255, 213, 79, 0.3), 0 0 60px rgba(255, 213, 79, 0.1)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'glass-lg': '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
      },
      backdropBlur: {
        'glass': '20px',
        'glass-lg': '30px',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [],
};

export default config;
