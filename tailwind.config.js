/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1d5288", // Logo color
        activeLink: "#3366cc",
        grayText: "#596780",
        headerBorder: "#c3d4e9",
      },
      fontFamily: {
        epilogue: ["Epilogue", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
