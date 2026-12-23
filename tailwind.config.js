/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Kiosk paint: see DESIGN.md for when to use each one.
      colors: {
        kiosk: { DEFAULT: '#FFC629', pale: '#FFF0C2' },
        onion: { DEFAULT: '#3B0D2A', soft: '#6B4459', line: '#E4D3DC', wash: '#F8F0F5' },
        pepper: { DEFAULT: '#C4231C', dark: '#9E1812', wash: '#FDECEA' },
        leaf: { DEFAULT: '#1D6B37', wash: '#E4F3E8' }
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif'],
        sign: ['"Bowlby One"', '"Arial Black"', 'sans-serif']
      }
    }
  },
  plugins: []
};
