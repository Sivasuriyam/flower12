/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand color — refreshed from green to a modern indigo/violet
        brand: {
          50: '#f1f0ff',
          100: '#e3e0ff',
          200: '#c8c1ff',
          300: '#a494ff',
          400: '#8367ff',
          500: '#6c46f5',
          600: '#5934db',
          700: '#4827ad',
          800: '#3a2189',
          900: '#2e1d6b',
        },
        teal: {
          400: '#22c3d6',
          500: '#0ea5b8',
        },
        // Theme-aware tokens — driven by CSS variables so a single
        // "dark" class on <html> re-themes the whole app.
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        card: 'rgb(var(--color-card) / <alpha-value>)',
        ink: {
          900: 'rgb(var(--color-ink-900) / <alpha-value>)',
          700: 'rgb(var(--color-ink-700) / <alpha-value>)',
          500: 'rgb(var(--color-ink-500) / <alpha-value>)',
          400: 'rgb(var(--color-ink-400) / <alpha-value>)',
          300: 'rgb(var(--color-ink-300) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 37, 54, 0.04), 0 6px 20px rgba(28, 37, 54, 0.05)',
        'card-hover': '0 4px 10px rgba(28, 37, 54, 0.06), 0 16px 32px rgba(28, 37, 54, 0.10)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.55 },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.5s ease both',
        pulseSoft: 'pulseSoft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
