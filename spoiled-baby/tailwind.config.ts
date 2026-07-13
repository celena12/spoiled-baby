import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warmwhite: "#FAF8F5",
        champagne: "#F4EFE8",
        gold: {
          DEFAULT: "#C8A66A",
          soft: "#D9BE8F",
          deep: "#A9834E",
        },
        charcoal: "#2A2A2A",
        beige: "#E8DDD1",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      letterSpacing: {
        wide2: "0.14em",
        wide3: "0.22em",
      },
      maxWidth: {
        container: "1440px",
      },
      boxShadow: {
        soft: "0 4px 30px rgba(42,42,42,0.06)",
        header: "0 2px 20px rgba(42,42,42,0.06)",
      },
      keyframes: {
        stitchDraw: {
          "0%": { strokeDashoffset: "120" },
          "100%": { strokeDashoffset: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        stitch: "stitchDraw 0.6s ease forwards",
        fadeUp: "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
