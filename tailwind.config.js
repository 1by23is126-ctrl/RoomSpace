/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#090909',
          surface: '#111111',
          primary: '#FF4A2A',
          white: '#FFFFFF',
          secondary: '#A4A4A4',
          border: 'rgba(255,255,255,0.08)',
        },
      },
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
      },
      fontSize: {
        '9xl': '140px',
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      rotate: {
        '3': '3deg',
        '-3': '-3deg',
        '2': '2deg',
        '-2': '-2deg',
      },
    },
  },
  plugins: [],
}
