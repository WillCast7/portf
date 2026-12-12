/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tealish: '#2b999a',
        ink: '#0B0F17',
        sheet: '#0E1622',
        'sheet-deep': '#0A1019',
        paper: '#F4F1EA',
        muted: '#A6B0BC',
        faint: '#7C8794',
        aqua: '#2DD4BF',
        gold: { DEFAULT: '#C9A75D', light: '#E2C88A' },
      },
      fontFamily: {
        sans: ['Montserrat', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
