import type { Config } from "tailwindcss";

// Tokens from the Mind Interface Company design system (White theme).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      surface: "#ffffff",
      raised: "#f2f3f3", // surface-raised
      inverse: "#18191a", // surface-inverse
      "inverse-raised": "#232527",
      ink: "#18191a",
      muted: "#5a5d60", // ink-muted on white
      "muted-inverse": "#9aa0a4", // ink-muted on graphite
      "ink-inverse": "#f2f3f3",
      line: "#e3e4e5",
      "line-inverse": "#34373a",
      "line-strong": "#18191a",
      accent: "#ff4f00", // function only: product, primary action, live state
      "accent-ink": "#c23b00",
      data: "#2e5f5b",
      "data-inverse": "#7fbfb4",
      "data-muted": "#c9ccce",
      texture: "#c9ccce",
      danger: "#a3262a",
    },
    fontFamily: {
      sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
      mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
    },
    extend: {
      fontSize: {
        display: ["clamp(2.75rem, 7vw, 5rem)", { lineHeight: "0.95", letterSpacing: "-0.03em", fontWeight: "700" }],
        h1: ["clamp(2rem, 4.5vw, 2.75rem)", { lineHeight: "1.09", letterSpacing: "-0.02em", fontWeight: "700" }],
        h2: ["1.625rem", { lineHeight: "2rem", letterSpacing: "-0.01em", fontWeight: "700" }],
        "body-l": ["1.1875rem", { lineHeight: "1.875rem" }],
        body: ["1rem", { lineHeight: "1.625rem" }],
        small: ["0.875rem", { lineHeight: "1.25rem" }],
        data: ["0.8125rem", { lineHeight: "1.125rem" }],
      },
      borderRadius: { sm: "6px", md: "12px" },
      minHeight: { target: "48px", patient: "72px" },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};

export default config;
