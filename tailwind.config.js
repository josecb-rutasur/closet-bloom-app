/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        fog: '#DDD3C9',
        berry: '#ECC4C3',
        blossom: '#B97D7B',
        mauve: '#928E5E',
        green: '#575527',
        cream: '#FBF8F3',
        ink: '#3A3427',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
