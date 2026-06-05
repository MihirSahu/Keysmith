import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/renderer/index.html", "./src/renderer/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas)",
        elevated: "var(--color-elevated)",
        raised: "var(--color-raised)",
        hairline: "var(--color-hairline)",
        muted: "var(--color-muted)",
        gold: "var(--color-gold)",
        ink: "var(--color-ink)",
        good: "var(--color-good)",
        danger: "var(--color-danger)",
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
