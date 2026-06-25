import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Century 21 — versão luxo (preto + dourado)
        c21: {
          gold: "#C5A35A",
          "gold-light": "#E2CB95",
          "gold-dark": "#9C7E3F",
          ink: "#0B0B0C",
          "ink-soft": "#141416",
          "ink-card": "#17171A",
          line: "#2A2A2E",
          cream: "#F2ECE1",
          "cream-dim": "#B9B3A8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(135deg, #E2CB95 0%, #C5A35A 45%, #9C7E3F 100%)",
        "radial-gold":
          "radial-gradient(circle at center, rgba(197,163,90,0.18) 0%, rgba(197,163,90,0) 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-in": "fade-in 1s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
