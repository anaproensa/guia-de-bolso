/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#D8D3B3',
        card: '#FBF9F1',
        ink: '#603314',
        'ink-soft': '#8C7263',
        hairline: '#C7BE9A',
        kids: {
          DEFAULT: '#76845B',
          soft: '#E6EADA',
        },
        adults: {
          DEFAULT: '#57636E',
          soft: '#E2E5E7',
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
