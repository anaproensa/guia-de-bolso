/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#76845B',
        card: '#FBF9F1',
        ink: '#603314',
        'ink-soft': '#8C7263',
        hairline: '#C7BE9A',
        kids: {
          DEFAULT: '#7C93A8',
          soft: '#E4EAEF',
        },
        adults: {
          DEFAULT: '#603314',
          soft: '#EDE0D6',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
