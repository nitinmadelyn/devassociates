import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0b0b0b",
          light: "#141414",
          soft: "#1c1c1c",
        },
        cream: {
          DEFAULT: "#f8f5ef",
          dark: "#efe9dd",
        },
        gold: {
          DEFAULT: "#c9a24b",
          light: "#e2c988",
          dark: "#9c7a30",
        },
      },
      fontFamily: {
        serif: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.3em",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #9c7a30 0%, #e2c988 50%, #9c7a30 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(201,162,75,0.55)" },
          "70%": { boxShadow: "0 0 0 14px rgba(201,162,75,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(201,162,75,0)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "fade-up": "fade-up 0.8s ease forwards",
        "pulse-ring": "pulse-ring 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
