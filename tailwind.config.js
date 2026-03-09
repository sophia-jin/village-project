/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pixel-blue': '#5B9BD5',
        'pixel-light-blue': '#D6EEFF',
        'pixel-bg': '#E8F4FD',
        'pixel-dark': '#2C2C2C',
        'pixel-border': '#4A4A4A',
        'pixel-card-bg': '#FFFFFF',
        'pixel-button': '#5B9BD5',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
    },
  },
  plugins: [],
}
