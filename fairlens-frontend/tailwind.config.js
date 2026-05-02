/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Allow manual dark mode toggling or use class based
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',
        accent: '#00C9FF',
        highlight: '#FF6FD8',
        darkbg: '#0F172A',
        darkcard: '#1E293B'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
