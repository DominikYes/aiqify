import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        crimson: '#FF3355',
        armyblack: '#191315',
        blush: '#F9EFF2'
      },
      boxShadow: {
        glow: '0 0 60px rgba(255, 51, 85, 0.32)'
      },
      backgroundImage: {
        luxe: 'radial-gradient(circle at 20% 20%, rgba(255,51,85,.33), transparent 42%), radial-gradient(circle at 80% 12%, rgba(255,102,153,.22), transparent 40%), linear-gradient(145deg,#080608 0%,#191315 48%,#2a0a15 100%)'
      }
    }
  },
  plugins: []
} satisfies Config;
