/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Light mode: cool paper, not cream — deliberately avoids the warm-cream default.
        paper: {
          DEFAULT: "#F2F4F7",
          raised: "#FFFFFF",
        },
        // Dark mode: deep indigo-charcoal ink, not flat #111.
        ink: {
          DEFAULT: "#0F1320",
          raised: "#161B2C",
          100: "#1D2338",
        },
        // Primary accent: signal amber — evokes a data readout / terminal signal.
        signal: {
          DEFAULT: "#E8A33D",
          soft: "#F3C374",
          deep: "#C97F1E",
        },
        // Secondary accent: muted teal — used for graph edges / secondary tags only.
        edge: {
          DEFAULT: "#2DD4BF",
          soft: "#7EEAE0",
        },
        text: {
          primary: "#1B1F27",
          secondary: "#54596A",
          onDark: "#E7E9EE",
          onDarkSecondary: "#9AA1B4",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "0" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        dash: "dash 2.2s ease-out forwards",
        fadeUp: "fadeUp 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
