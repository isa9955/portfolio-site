import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        // Instrument Serif — editorial display for the wordmark + headings.
        display: ["var(--font-display)", "Georgia", "serif"],
        // Space Grotesk — body copy and UI.
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // JetBrains Mono — section eyebrows and metadata.
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        canvas: "var(--canvas)",
        "canvas-2": "var(--canvas-2)",
        ink: "var(--ink)",
        accent: "var(--accent)",
        "accent-ink": "var(--accent-ink)",
        plum: "var(--plum)",
        cream: "var(--cream)",
        night: "var(--night)",
      },
    },
  },
  plugins: [],
};

export default config;
