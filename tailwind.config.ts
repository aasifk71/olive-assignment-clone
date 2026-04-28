/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#1d3017",      // The deep green for text/buttons
          olive: "#84a424",     // The bright green for the logo
          bg: "#fcfefb",        // The creamy off-white background
        },
      },
      fontFamily: {
        serif: ['Instrument Serif', 'serif'], // Heading font
        sans: ['Inter', 'sans-serif'],        // Body font
      },
    },
  },
  plugins: [],
}