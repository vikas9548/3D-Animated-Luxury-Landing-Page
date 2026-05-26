/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#dfc776',
          dark: '#a88630',
        },
        luxury: {
          black: '#0A0A0A',
          charcoal: '#121212',
          surface: '#1A1A1A',
          surfaceLight: '#262626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Bebas Neue', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F3E7C4 0%, #C9A84C 50%, #8A6F27 100%)',
      }
    },
  },
  plugins: [],
}
