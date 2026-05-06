import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#07111F",
        slateblue: "#22314A",
        signal: "#2ED3B7",
        mint: "#7EE7C7",
        gold: "#D6A94F",
        paper: "#F6F8FA"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(46, 211, 183, 0.16)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(46,211,183,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(46,211,183,.07) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
