/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#f1f5f9",
        basil: "#14532d",
        ember: "#b45309",
        blush: "#fef3c7",
      },
      boxShadow: {
        plate: "0 12px 30px rgba(15, 23, 42, 0.15)",
      },
    },
  },
  plugins: [],
};
