import type { Config } from "tailwindcss";

const color = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;
const palette = (name: string) =>
  Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((shade) => [shade, color(name)]));

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      colors: {
        background: color("background"),
        surface: color("surface"),
        "surface-raised": color("surface-raised"),
        foreground: color("foreground"),
        primary: color("text-primary"),
        secondary: color("text-secondary"),
        muted: color("text-muted"),
        border: color("border"),
        white: color("foreground"),
        black: color("background"),
        slate: {
          50: color("foreground"),
          100: color("text-primary"),
          200: color("text-secondary"),
          300: color("text-secondary"),
          400: color("text-muted"),
          500: color("text-muted"),
          600: color("text-muted"),
          700: color("border"),
          800: color("surface"),
          900: color("background"),
          950: color("background")
        },
        gray: {
          50: color("foreground"),
          100: color("text-primary"),
          200: color("text-secondary"),
          300: color("text-secondary"),
          400: color("text-muted"),
          500: color("text-muted"),
          600: color("text-muted"),
          700: color("border"),
          800: color("surface"),
          900: color("background"),
          950: color("background")
        },
        charcoal: palette("charcoal"),
        emerald: palette("emerald"),
        copper: palette("copper"),
        "warm-gray": palette("warm-gray"),
        forest: palette("forest"),
        ivory: palette("ivory"),
        terracotta: palette("terracotta"),
        sage: palette("sage"),
        stone: palette("stone"),
        accent: {
          terracotta: color("terracotta"),
          sage: color("sage"),
          forest: color("forest")
        },
      },
      boxShadow: {
        glow: "0 0 18px -8px rgb(var(--terracotta-rgb) / 0.12)",
        elevated: "0 20px 50px rgb(var(--shadow-rgb) / 0.3)",
        glass: "inset 0 1px 0 0 rgb(var(--foreground-rgb) / 0.08)"
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, rgb(var(--foreground-rgb) / 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--foreground-rgb) / 0.035) 1px, transparent 1px)"
      },
      animation: {
        "spin-slow": "spin 25s linear infinite",
        "pulse-slow": "pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        marquee: "marquee 35s linear infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
