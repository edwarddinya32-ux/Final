import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ledger / manuscript palette — see DESIGN.md for rationale
        ink: {
          DEFAULT: "#1B2430",
          soft: "#3A4453",
        },
        paper: {
          DEFAULT: "#EDE6D6",
          deep: "#E3DAC5",
          line: "#D9CEB4",
        },
        brick: {
          DEFAULT: "#A8412E",
          dark: "#8A3323",
        },
        brass: {
          DEFAULT: "#B8923D",
          soft: "#D4B876",
        },
        teal: {
          DEFAULT: "#2F6F62",
          dark: "#245349",
        },
      },
      fontFamily: {
        display: ["var(--font-newsreader)", "Georgia", "serif"],
        body: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        sm: "2px",
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
