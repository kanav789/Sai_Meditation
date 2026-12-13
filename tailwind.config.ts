import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#07090F",
          900: "#0B0F1B",
          800: "#101626",
          700: "#171F35"
        },
        gold: {
          300: "#F5DE9C",
          400: "#E8C97A",
          500: "#C79A3B"
        },
        jade: {
          300: "#83DEC9",
          500: "#3FA890"
        },
        ember: {
          300: "#F2A97E",
          500: "#D97742"
        },
        alabaster: "#F4F1EA",
        slateSand: "#B0B7C7",
        mist: "#858FA6"
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"]
      },
      boxShadow: {
        card: "0 20px 50px rgba(0, 0, 0, 0.42)",
        glow: "0 0 36px rgba(232, 201, 122, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
