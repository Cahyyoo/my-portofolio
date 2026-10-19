/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-orbitron)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        cyber: {
          bg: '#030712',
          panel: '#07101f',
          cyan: '#00f0ff',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          emerald: '#10b981',
        },
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(to right, rgba(6, 182, 212, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.07) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
