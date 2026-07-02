/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0f1f0f",
          card: "#1a2d1a",
          cardHover: "#1e341e",
          border: "#2a3f2a",
          accent: "#c8e63c",
          accentLight: "#d4f040",
          text: "#e8f0e8",
          muted: "#8a9e8a",
          yellow: "#c8e63c",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Georgia", "serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0f1f0f 0%, #1a3a1a 50%, #0a1a0a 100%)",
      },
    },
  },
  plugins: [],
};
