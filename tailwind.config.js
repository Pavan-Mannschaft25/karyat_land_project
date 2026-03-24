/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A3D3D",
        accent: "#1A6B6B",
        lightBg: "#F5F5F5",
        cardBg: "#FFFFFF",
        textDark: "#0D0D0D",
        textMuted: "#5C5C5C",
        success: "#10B981",
        border: "#E5E5E5",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
