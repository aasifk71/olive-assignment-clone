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
          dark: "#1d3017",      // Dark green for text/buttons
          olive: "#87A922",     // Bright green for logo
          bg: "#FCFEFB",        // Off-white background
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)"], // For the main heading
        sans: ["var(--font-inter)"],  // For body text
      },
    },
  },
  plugins: [],
};
export default config;