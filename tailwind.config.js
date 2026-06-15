/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Surface tokens (driven by CSS variables for theme toggling)
        canvas: 'var(--bg-primary)',
        surface: 'var(--bg-secondary)',
        card: 'var(--bg-card)',
        'card-hover': 'var(--bg-card-hover)',
        line: 'var(--border)',
        fg: {
          DEFAULT: 'var(--text-primary)',
          soft: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        // Accent: purple -> cyan
        accent: {
          DEFAULT: '#a855f7',
          light: '#c084fc',
          dark: '#9333ea',
          cyan: '#22d3ee',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 15px 40px -10px rgba(168, 85, 247, 0.4)',
        'glow-cyan': '0 15px 40px -10px rgba(34, 211, 238, 0.35)',
        card: '0 10px 40px -15px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #a855f7 0%, #22d3ee 100%)',
        'radial-glow': 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        wave: {
          '0%, 60%, 100%': { transform: 'rotate(0deg)' },
          '10%, 30%': { transform: 'rotate(14deg)' },
          '20%': { transform: 'rotate(-8deg)' },
          '40%, 50%': { transform: 'rotate(-4deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'grid-drift': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        wave: 'wave 2.5s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        'grid-drift': 'grid-drift 18s linear infinite',
      },
    },
  },
  plugins: [],
};
