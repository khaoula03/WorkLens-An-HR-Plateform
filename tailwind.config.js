/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  important: true,
  theme: {
    extend: {
      colors: {
        "color-primary": "#7F56D9",
        "header-title": "#101828",
        "header-subtitle": "#667085",
        "form-labels": "#344054",
      },
      fontFamily: {
        Rometto: ["Rammetto One", "sans-serif"],
        Anton: ["Anton", "sans-serif"],
      },
    },
  },
  plugins: [],
};
