/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#142D27',
          deep: '#142D27',
          midnight: '#0D211D',
          dark: '#091815',
          light: '#1B3A33',
        },
        ivory: {
          DEFAULT: '#F7F4ED',
          warm: '#F7F4ED',
          soft: '#FAF8F5',
        },
        sand: {
          DEFAULT: '#E9E2D5',
          soft: '#E9E2D5',
          light: '#F2EDE4',
          muted: '#D8CFBE',
        },
        gold: {
          DEFAULT: '#C6A875',
          champagne: '#C6A875',
          light: '#D9C197',
          dark: '#A68854',
        },
        charcoal: {
          DEFAULT: '#242622',
          muted: '#3D403A',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.2em',
        editorial: '0.15em',
        wide: '0.08em',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

