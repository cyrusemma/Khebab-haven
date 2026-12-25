/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // See DESIGN.md for when to use each one.
      colors: {
        ink: { DEFAULT: '#1E1A17', soft: '#665D56', line: '#E8E4E0', wash: '#F7F5F3' },
        ember: { DEFAULT: '#C8400A', dark: '#A33207', pale: '#FDEFE7' },
        leaf: { DEFAULT: '#1D6B37', wash: '#E4F3E8' },
        alert: { DEFAULT: '#B3202A', wash: '#FCECEE' }
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
