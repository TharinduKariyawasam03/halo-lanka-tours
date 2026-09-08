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
          50: '#FDFBF8',
          100: '#F8F3EC',
          200: '#EEDFCF',
          300: '#E3CBAD',
          400: '#D5B898', // Primary brand
          500: '#C4A480',
          600: '#A68460',
          700: '#826445',
          800: '#5E4730',
          900: '#3D2D1E',
        },
        ivory: {
          50: '#FFFFFF',
          100: '#FAF7F0', // Main soft background
          200: '#F4EFE6',
          300: '#E8DFD0',
        },
        sky: {
          50: '#F5FAFA',
          100: '#E8F4F5', // Secondary light background
          200: '#D3ECEE',
          300: '#B0DCE0',
        },
        charcoal: {
          400: '#667579', // Muted text
          500: '#47565B',
          600: '#344347',
          700: '#26363B', // Primary deep text
          800: '#1A272B',
          900: '#111B1E',
        },
        sage: {
          100: '#E5ECE7',
          200: '#CAD8CD',
          400: '#879A8C', // Subtle natural accent
          500: '#6F8474',
          600: '#546658',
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
