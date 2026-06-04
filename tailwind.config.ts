import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/renderer/index.html", "./src/renderer/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0A0B0D",
        elevated: "#16181C",
        raised: "#202329",
        hairline: "#2B2E35",
        muted: "#A8ACB3",
        gold: "#D6A23A",
        ink: "#0A0B0D",
        good: "#05B169",
        danger: "#CF202F",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Geist Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "24px",
        pill: "100px",
      },
      boxShadow: {
        panel: "0 18px 60px rgba(0, 0, 0, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
