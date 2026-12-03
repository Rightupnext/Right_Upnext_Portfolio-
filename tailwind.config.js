/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#F8FBFF',
          deep: '#EFF6FF',
          surface: '#FFFFFF',
          card: '#F8FBFF',
          cardHover: '#EFF6FF',
          cardActive: '#DBEAFE',
        },
        accent: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          light: '#60A5FA',
          cyan: '#38BDF8',
          glow: 'rgba(37, 99, 235, 0.28)',
        },
        borderMuted: 'rgba(15, 23, 42, 0.12)',
        borderHover: 'rgba(37, 99, 235, 0.4)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        widest: '0.15em',
        extreme: '0.25em',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(37, 99, 235, 0.14)',
        'glow-md': '0 0 35px rgba(37, 99, 235, 0.22)',
        'glow-lg': '0 0 60px rgba(37, 99, 235, 0.3)',
        'glow-cyan': '0 0 40px rgba(56, 189, 248, 0.25)',
        'card-inner': 'inset 0 1px 1px 0 rgba(15, 23, 42, 0.05)',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at 50% 0%, rgba(37, 99, 255, 0.18), transparent 70%)',
        'radial-glow-center': 'radial-gradient(circle at 50% 50%, rgba(37, 99, 255, 0.15), transparent 60%)',
        'grid-pattern': 'linear-gradient(to right, rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.06) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}

