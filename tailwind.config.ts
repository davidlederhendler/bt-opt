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
        // Command-center surfaces
        bg: "#20282B",
        panel: "#2C3438",
        surface: "#364044",
        elevated: "#3E494E",
        // Brand
        accent: {
          DEFAULT: "#BE9860",
          soft: "#CBAE7E",
          dim: "#8C7146",
        },
        // Text
        ink: "#F5F2EA",
        muted: "#9AA0A6",
        faint: "#6E767C",
        // Status semantics
        ok: "#5BBB7B",
        warn: "#E0A341",
        bad: "#D9534F",
        // D / T / W / E constraint hues
        dtwe: {
          d: "#5B8DEF", // Demand
          t: "#46C2B8", // Travel time
          w: "#B083E0", // Workforce
          e: "#E0824A", // Equipment
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "2xl": "1.1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 0 rgba(245,242,234,0.03) inset, 0 18px 40px -28px rgba(0,0,0,0.7)",
        glow: "0 0 0 1px rgba(190,152,96,0.35), 0 12px 30px -12px rgba(190,152,96,0.25)",
        pop: "0 24px 60px -24px rgba(0,0,0,0.8)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(217,83,79,0.45)" },
          "70%": { boxShadow: "0 0 0 10px rgba(217,83,79,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(217,83,79,0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
