import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-syne)", "sans-serif"],
      },
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
        hairline: "var(--color-hairline)",
        "ink-white": "var(--color-white)",
        ink: "var(--color-ink)",
        body: "var(--color-body)",
        muted: "var(--color-muted)",
        soft: "var(--color-soft)",
        faint: "var(--color-faint)",
        dim: "var(--color-dim)",
        ghost: "var(--color-ghost)",
        accent: "var(--color-accent)",
        "accent-deep": "var(--color-accent-deep)",
        visitor: "var(--color-visitor)",
        "visitor-ink": "var(--color-visitor-ink)",
      },
    },
  },
  plugins: [],
};

export default config;
