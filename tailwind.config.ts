import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "var(--bg)",
          deep: "var(--bg-deep)",
        },
        panel: "var(--panel)",
        surface: {
          DEFAULT: "var(--surface-1)",
          hover: "var(--surface-2)",
        },
        ink: {
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          faint: "var(--ink-faint)",
        },
        hairline: {
          DEFAULT: "var(--hairline)",
          strong: "var(--hairline-strong)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          text: "var(--accent-text)",
          ink: "var(--accent-ink)",
        },
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        control: "8px",
        card: "12px",
        panel: "20px",
      },
      boxShadow: {
        window: "var(--shadow-window)",
        card: "var(--shadow-card)",
      },
    },
  },
  plugins: [],
};
export default config;
