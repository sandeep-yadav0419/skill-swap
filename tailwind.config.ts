import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Base — deep indigo, not pure black
        ink: {
          DEFAULT: '#0B0E1A',
          surface: '#12162B',
          raised: '#1A1F3C',
          border: '#272C4D',
        },
        paper: {
          DEFAULT: '#F7F7FB',
          muted: '#ECEDF6',
        },
        text: {
          hi: '#F5F6FB',
          muted: '#9BA0C4',
          dim: '#666C94',
        },
        // Dual accent system: violet = "offer / teach", amber = "want / learn"
        offer: {
          DEFAULT: '#8B7CF6',
          soft: '#C4BBFB',
          dim: '#4B3F9E',
        },
        want: {
          DEFAULT: '#F5B342',
          soft: '#FBD996',
          dim: '#8A5E12',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'swap-gradient': 'linear-gradient(135deg, #8B7CF6 0%, #F5B342 100%)',
        'ink-radial': 'radial-gradient(circle at 20% -10%, #1A1F3C 0%, #0B0E1A 55%)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139,124,246,0.15), 0 8px 30px rgba(139,124,246,0.15)',
      },
      keyframes: {
        orbit: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        orbit: 'orbit 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
