/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#050d1b',
          900: '#0a1630',
          800: '#112948',
          700: '#19395e',
          600: '#2271c0',
          500: '#4f93e2',
          400: '#7db8ff',
          300: '#adcffc',
          200: '#d8e8ff',
          100: '#eef6ff',
        },
      },
      boxShadow: {
        glass: '0 35px 120px rgba(6, 13, 27, 0.25)',
      },
    },
  },
  plugins: [],
}