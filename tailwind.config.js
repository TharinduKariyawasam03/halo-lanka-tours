/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: 'rgb(var(--sand-50) / <alpha-value>)',
          100: 'rgb(var(--sand-100) / <alpha-value>)',
          200: 'rgb(var(--sand-200) / <alpha-value>)',
          300: 'rgb(var(--sand-300) / <alpha-value>)',
          400: 'rgb(var(--sand-400) / <alpha-value>)',
          500: 'rgb(var(--sand-500) / <alpha-value>)',
          600: 'rgb(var(--sand-600) / <alpha-value>)',
          700: 'rgb(var(--sand-700) / <alpha-value>)',
          800: 'rgb(var(--sand-800) / <alpha-value>)',
          900: 'rgb(var(--sand-900) / <alpha-value>)',
        },
        ivory: {
          50: 'rgb(var(--ivory-50) / <alpha-value>)',
          100: 'rgb(var(--ivory-100) / <alpha-value>)',
          200: 'rgb(var(--ivory-200) / <alpha-value>)',
          300: 'rgb(var(--ivory-300) / <alpha-value>)',
        },
        sky: {
          50: 'rgb(var(--sky-50) / <alpha-value>)',
          100: 'rgb(var(--sky-100) / <alpha-value>)',
          200: 'rgb(var(--sky-200) / <alpha-value>)',
          300: 'rgb(var(--sky-300) / <alpha-value>)',
        },
        charcoal: {
          400: 'rgb(var(--charcoal-400) / <alpha-value>)',
          500: 'rgb(var(--charcoal-500) / <alpha-value>)',
          600: 'rgb(var(--charcoal-600) / <alpha-value>)',
          700: 'rgb(var(--charcoal-700) / <alpha-value>)',
          800: 'rgb(var(--charcoal-800) / <alpha-value>)',
          900: 'rgb(var(--charcoal-900) / <alpha-value>)',
        },
        sage: {
          100: 'rgb(var(--sage-100) / <alpha-value>)',
          200: 'rgb(var(--sage-200) / <alpha-value>)',
          400: 'rgb(var(--sage-400) / <alpha-value>)',
          500: 'rgb(var(--sage-500) / <alpha-value>)',
          600: 'rgb(var(--sage-600) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(38, 54, 59, 0.05), 0 2px 6px -2px rgba(38, 54, 59, 0.03)',
        'card': '0 10px 30px -4px rgba(38, 54, 59, 0.06), 0 4px 12px -2px rgba(38, 54, 59, 0.03)',
        'elevated': '0 20px 40px -8px rgba(38, 54, 59, 0.09), 0 8px 16px -4px rgba(38, 54, 59, 0.04)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
