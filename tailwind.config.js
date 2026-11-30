/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#059669',
          dark: '#047857',
          light: '#d1fae5',
        },
      },
      screens: {
        sm: '640px',
        lg: '1024px',
      },
    },
  },
  plugins: [],
}