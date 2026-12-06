/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['Poppins', 'Inter', 'sans-serif'] },
      colors: {
        // Pakistani green = trust, gold = warmth
        brand: { 50: '#effaf3', 100: '#d7f3e1', 200: '#b1e6c8', 300: '#7dd3a8', 400: '#46b97f', 500: '#1f9d62', 600: '#0f7f4c', 700: '#0c653e', 800: '#0b5033', 900: '#093f2a' },
        gold: { 400: '#f5c451', 500: '#eab12a', 600: '#c98f12' },
      },
    },
  },
  plugins: [],
};
