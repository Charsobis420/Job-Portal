/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Semantic surface/text scale backed by CSS variables for automatic Light/Dark mode
        "mine-shaft": {
          50: "rgb(var(--ms-50) / <alpha-value>)",
          100: "rgb(var(--ms-100) / <alpha-value>)",
          200: "rgb(var(--ms-200) / <alpha-value>)",
          300: "rgb(var(--ms-300) / <alpha-value>)",
          400: "rgb(var(--ms-400) / <alpha-value>)",
          500: "rgb(var(--ms-500) / <alpha-value>)",
          600: "rgb(var(--ms-600) / <alpha-value>)",
          700: "rgb(var(--ms-700) / <alpha-value>)",
          800: "rgb(var(--ms-800) / <alpha-value>)",
          900: "rgb(var(--ms-900) / <alpha-value>)",
          950: "rgb(var(--ms-950) / <alpha-value>)",
        },
        // Modern Indigo/Violet primary accent scale (keeps alias so every component upgrades seamlessly)
        gold: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "rgb(var(--accent-300) / <alpha-value>)",
          400: "rgb(var(--accent-400) / <alpha-value>)",
          500: "rgb(var(--accent-500) / <alpha-value>)",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        "bright-sun": {
          400: "rgb(var(--accent-400) / <alpha-value>)",
          500: "rgb(var(--accent-500) / <alpha-value>)",
        },
        cyanGlow: {
          400: "#22d3ee",
          500: "#06b6d4",
        },
      },
      keyframes: {
        "option-animation": {
          from: { opacity: "0", transform: "translateX(-16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "option-animation": "option-animation 200ms ease forwards",
      },
      boxShadow: {
        "glow-indigo": "0 0 0 1px rgb(var(--accent-400) / 0.35), 0 12px 32px -12px rgb(var(--accent-400) / 0.35)",
        "card-soft": "0 1px 2px 0 rgb(15 23 42 / 0.05), 0 8px 24px -16px rgb(15 23 42 / 0.12)",
      },
      screens: {
        xsm: "350px",
        xs: "476px",
        sm: "640px",
        md: "768px",
        bs: "899px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",

        "2xl-mx": { max: "1535px" },
        "xl-mx": { max: "1279px" },
        "lg-mx": { max: "1023px" },
        "bs-mx": { max: "899px" },
        "md-mx": { max: "767px" },
        "sm-mx": { max: "639px" },
        "xs-mx": { max: "475px" },
        "xsm-mx": { max: "349px" },
      },
    },
  },
  plugins: [],
};
