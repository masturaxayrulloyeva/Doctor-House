/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        forest: 'rgb(var(--c-forest-bg) / <alpha-value>)',
        heading: 'rgb(var(--c-heading) / <alpha-value>)',
        primary: 'rgb(var(--c-primary) / <alpha-value>)',
        moss: 'rgb(var(--c-primary) / <alpha-value>)',
        sage: 'rgb(var(--c-border) / <alpha-value>)',
        'sage-soft': 'rgb(var(--c-sage-soft) / <alpha-value>)',
        mint: 'rgb(var(--c-mint) / <alpha-value>)',
        paper: 'rgb(var(--c-page) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        amber: 'rgb(var(--c-amber) / <alpha-value>)',
        danger: 'rgb(var(--c-danger) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(23, 75, 58, 0.14)',
        card: '0 2px 12px -4px rgba(14, 27, 22, 0.10)',
      },
    },
  },
  plugins: [],
}
