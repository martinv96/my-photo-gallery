/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",   // <-- ajoute cette ligne si tu utilises src/pages
  ],
  theme: {
    extend: {},
  },
  darkMode: "class", // <-- active le mode sombre basé sur une classe
  plugins: [],
};
