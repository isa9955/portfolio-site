import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        // Editorial display serif for the cinematic hero + headings.
        display: ["var(--font-display)", "Georgia", "serif"],
        // Clean sans for body copy.
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Monospace for the "engineer" details in the calm sections.
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // Theme-aware tokens — their values are swapped by the scroll-driven
        // theme system in globals.css (data-theme on <html>).
        ink: "rgb(var(--ink) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
