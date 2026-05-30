/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#5E0ED7',
        dark: '#1C1A17',
      },
      fontFamily: {
        inter: ["'Inter'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}
