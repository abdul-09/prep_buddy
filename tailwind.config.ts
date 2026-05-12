import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: "#1a1a1a",
        paper: "#fafaf7",
        muted: "#6b6b6b",
        line: "#e6e4dc",
        accent: "#1f4d3f",
        accentSoft: "#e8f0ec",
      },
    },
  },
  plugins: [],
};

export default config;
