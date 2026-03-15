import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2F5E",
          dark: "#132246",
          light: "#2A4580",
        },
        gold: {
          DEFAULT: "#D4961A",
          light: "#F5C842",
        },
        "off-white": "#F4F1EC",
        charcoal: "#2B2B2B",
        "mid-gray": "#6B7280",
        "light-gray": "#E5E7EB",
        "emergency-red": "#B91C1C",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["3.5rem", { lineHeight: "1.1", fontWeight: "900" }],
        "display-mobile": ["2.25rem", { lineHeight: "1.1", fontWeight: "900" }],
        "h1": ["2.75rem", { lineHeight: "1.15", fontWeight: "700" }],
        "h1-mobile": ["2rem", { lineHeight: "1.15", fontWeight: "700" }],
        "h2": ["2rem", { lineHeight: "1.2", fontWeight: "700" }],
        "h2-mobile": ["1.625rem", { lineHeight: "1.2", fontWeight: "700" }],
        "h3": ["1.5rem", { lineHeight: "1.3", fontWeight: "700" }],
        "h3-mobile": ["1.25rem", { lineHeight: "1.3", fontWeight: "700" }],
        "h4": ["1.125rem", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.65", fontWeight: "400" }],
        "body": ["1rem", { lineHeight: "1.65", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }],
        "label": ["0.75rem", { lineHeight: "1", fontWeight: "600", letterSpacing: "0.12em" }],
        "nav": ["0.9375rem", { lineHeight: "1", fontWeight: "500" }],
      },
      spacing: {
        "section": "5rem",
        "section-sm": "3rem",
      },
      animation: {
        "slide-up": "slideUp 300ms ease-out forwards",
        "fade-in": "fadeIn 400ms ease forwards",
        "lift": "lift 150ms ease-out forwards",
      },
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        lift: {
          "0%": { transform: "translateY(0)", boxShadow: "none" },
          "100%": { transform: "translateY(-4px)", boxShadow: "0 8px 24px rgba(27,47,94,0.15)" },
        },
      },
      transitionDuration: {
        "150": "150ms",
        "200": "200ms",
        "250": "250ms",
        "300": "300ms",
        "400": "400ms",
      },
    },
  },
  plugins: [],
};

export default config;
