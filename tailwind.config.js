/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          950: '#050811',
          900: '#090f1e',
          850: '#0d1528',
          800: '#121c35',
          700: '#1b2847',
        },
      },
      backgroundImage: {
        'qa-grid':
          'linear-gradient(to right, rgba(59, 130, 246, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.06) 1px, transparent 1px)',
        'qa-grid-light':
          'linear-gradient(to right, rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.06) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(59, 130, 246, 0.25)',
        'glow-purple': '0 0 40px -10px rgba(139, 92, 246, 0.25)',
      },
    },
  },
  plugins: [],
};
