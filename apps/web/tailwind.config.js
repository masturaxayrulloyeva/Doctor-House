/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        forest: '#123524',
        moss: '#2F6B4A',
        sage: '#DCE8DD',
        mint: '#8FD0A3',
        paper: '#F7FAF7',
        ink: '#0C0F0D',
        amber: '#B7791F',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
