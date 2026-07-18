/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#03050c',
          900: '#070b19',
          800: '#0f172a',
          700: '#1e293b'
        },
        cyan: {
           glow: '#00f2ff',
           accent: '#00d8f6'
        },
        gold: {
          victory: '#ffd700',
          glow: '#ffae00'
        },
        neon: {
          green: '#00ff66',
          pink: '#ff007f',
          purple: '#9d00ff'
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Space Grotesk', 'sans-serif']
      },
      boxShadow: {
        'glow-cyan': '0 0 25px rgba(0, 242, 255, 0.4)',
        'glow-gold': '0 0 25px rgba(255, 215, 0, 0.4)',
        'glow-neon': '0 0 25px rgba(0, 255, 102, 0.4)',
        'glow-pink': '0 0 25px rgba(255, 0, 127, 0.4)',
        'glass-panel': '0 20px 50px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.15)',
        'vision-pro': '0 30px 60px -12px rgba(0, 0, 0, 0.85), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
      },
      backgroundImage: {
        'hologram-radial': 'radial-gradient(circle at 50% 50%, rgba(0, 242, 255, 0.15) 0%, rgba(7, 11, 25, 0.95) 70%)',
        'gold-radial': 'radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.2) 0%, rgba(7, 11, 25, 0.95) 70%)',
        'stadium-grid': 'linear-gradient(to right, rgba(0, 242, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 242, 255, 0.05) 1px, transparent 1px)'
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'scanline': 'scanline 8s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'laser': 'laserMove 2s ease-in-out infinite alternate'
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.02)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        laserMove: {
          '0%': { filter: 'drop-shadow(0 0 10px #00f2ff)' },
          '100%': { filter: 'drop-shadow(0 0 25px #ffd700)' }
        }
      }
    },
  },
  plugins: [],
}
