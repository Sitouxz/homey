import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF5A5F",
          dark: "#FF4F6B",
        },
        background: {
          DEFAULT: "#FFFFFF",
          light: "#F7F7F7",
        },
        border: {
          DEFAULT: "#E5E5E5",
        },
        textPrimary: "#333333",
        textSecondary: "#666666",
        textMuted: "#777777",
        rating: "#FFC107",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

