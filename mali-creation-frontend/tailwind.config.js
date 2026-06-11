/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        primary: "#795900",
        primaryContainer: "#fbbf24",
        secondary: "#855300",
        secondaryContainer: "#fea619",
        background: "#fffdf5",
        surface: "#ffffff",
        surfaceLow: "#fff8df",
        surfaceHigh: "#ffefb2",
        textMain: "#121c2a",
        textMuted: "#4f4633",
        outlineSoft: "#d3c5ac",
      },
      boxShadow: {
        glow: "0 0 25px rgba(251, 191, 36, 0.35)",
        soft: "0 10px 30px rgba(121, 89, 0, 0.10)",
      },
    },
  },
  plugins: [],
};
