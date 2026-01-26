/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#d8871d",   // blue
          light: "#062630",
          dark: "#505153"
        },
        secondary: {
          DEFAULT: "#10B981",   // green
          light: "#34D399",
          dark: "#047857"
        },
        accent: {
          DEFAULT: "#F59E0B",   // amber
          light: "#FBBF24",
          dark: "#B45309"
        }
      },
    },
  },
  plugins: [],
}