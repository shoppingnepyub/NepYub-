import type { Config } from "tailwindcss";

// NepYub Shopping design tokens.
// Palette is deliberately a vivid saffron-orange (not the muted terracotta
// that AI tools default to) paired with a near-black slate and warm paper
// white, so the brand reads as its own thing rather than a template.
const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#FF6A00", // primary saffron-orange
          dark: "#E85D00",
          light: "#FFA75C",
          50: "#FFF3E8",
        },
        ink: {
          DEFAULT: "#1F2430", // dark gray / near-black slate (not pure black)
          soft: "#3A4152",
          muted: "#6B7280",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          muted: "#F6F7F9",
        },
        gold: "#F4B400", // ratings
        success: "#17A673",
        danger: "#E23B3B", // discounts / flash sale
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      clipPath: {
        tag: "polygon(0 0, 100% 0, 100% 100%, 6% 100%, 0 88%)",
      },
      keyframes: {
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(255,106,0,0.35)" },
          "100%": { boxShadow: "0 0 0 8px rgba(255,106,0,0)" },
        },
      },
      animation: {
        "slide-up": "slide-up 0.5s ease-out both",
        "pulse-ring": "pulse-ring 1.6s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
