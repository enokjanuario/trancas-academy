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
        primary: {
          DEFAULT: "#8B4513",
          dark: "#6B3410",
          light: "#A0522D",
        },
        secondary: "#D4A574",
        accent: {
          DEFAULT: "#FFD700",
          dark: "#E6C200",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        heading: ["Playfair Display", "serif"],
      },
      animation: {
        pulse: "pulse 2s infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(139, 69, 19, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(139, 69, 19, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
