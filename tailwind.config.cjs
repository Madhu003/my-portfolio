/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#C5A059",
        "gold-light": "#D4B878",
        "dark-bg": "#0a0a0a",
        "dark-card": "#111111",
        "dark-border": "#1e1e1e",
      },
      fontFamily: {
        oswald: ["Oswald", "sans-serif"],
        cormorant: ["Cormorant Garamond", "serif"],
        manrope: ["Manrope", "sans-serif"],
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        "count-up": "countUp 2s ease-out forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
