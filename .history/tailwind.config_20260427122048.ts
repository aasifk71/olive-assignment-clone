import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#1d3017",      // Dark green text
          olive: "#87A922",     // Bright logo green
          bg: "#FCFEFB",        // Light cream background
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)"], 
        sans: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
};
export default config;