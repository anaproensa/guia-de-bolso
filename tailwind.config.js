/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EEEBDD',
        card: '#FBFAF3',
        ink: '#262F27',
        'ink-soft': '#5C6659',
        hairline: '#D9D3BE',
        kids: {
          DEFAULT: '#B27F27',
          soft: '#F1E2BE',
        },
        adults: {
          DEFAULT: '#79536A',
          soft: '#EADAE3',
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
