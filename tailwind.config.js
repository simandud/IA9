/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7f5',
          100: '#b3e8e0',
          200: '#80d9cb',
          300: '#4dcab6',
          400: '#26bba4',
          500: '#1aa08a',
          600: '#16836f',
          700: '#126654',
          800: '#0e4939',
          900: '#0a2c1e',
        },
        secondary: {
          50: '#e6f2ff',
          100: '#b3d9ff',
          200: '#80c0ff',
          300: '#4da7ff',
          400: '#1a8eff',
          500: '#0075e6',
          600: '#005cb3',
          700: '#004380',
          800: '#002a4d',
          900: '#00111a',
        },
      },
    },
  },
  plugins: [],
}
