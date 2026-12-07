import type { Config } from "tailwindcss";

// Mind Interface Company design system tokens.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18191a", // graphite-900: text, footer ground
        muted: "#5a5d60", // grey-700: supporting text on white
        raised: "#f2f3f3", // grey-50: panels
        line: "#e3e4e5", // grey-100: hairlines
        grey: { 300: "#c9ccce", 500: "#9aa0a4" },
        graphite: { 800: "#232527" },
        accent: { DEFAULT: "#ff4f00", ink: "#c23b00" }, // orange: function only
        data: "#2e5f5b", // teal: data only
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
      maxWidth: { site: "1200px" },
    },
  },
  plugins: [],
};

export default config;
