import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0d12",
          900: "#0f141b",
          800: "#161c26",
          700: "#1f2733",
        },
        gold: {
          DEFAULT: "#d4a437",
          light: "#e7c46a",
          dark: "#a97f1f",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
