/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans:  ['Jost', 'sans-serif'],
      },
      colors: {
        navy:  '#181C14',
        navy2: '#252820',
        gold:  '#697565',
        beige: '#e8dcc8',
      },
    },
  },
  plugins: [],
}
