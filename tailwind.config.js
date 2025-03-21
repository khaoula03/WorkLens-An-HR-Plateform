/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  important: true,
  theme: {
    extend: {
      colors: {
        "color-primary": "#904fd1",
        "header-title": "#101828",
        "header-subtitle": "#667085",
        "form-labels": "#344054",
      },
    },
  },
  plugins: [],
};
