import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#050711",
        obsidian: "#080d1e",
        cyanCore: "#39f6ff",
        neonViolet: "#9f6bff",
        plasmaPink: "#ff4fd8",
        signalGreen: "#5cffb1"
      },
      fontFamily: {
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 30px rgb(57 246 255 / 0.25)",
        violet: "0 0 34px rgb(159 107 255 / 0.23)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at center, rgb(57 246 255 / 0.13) 0 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
