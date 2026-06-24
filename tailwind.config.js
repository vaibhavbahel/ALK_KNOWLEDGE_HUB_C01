/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#102a43",
        navy: "#0b2239",
        teal: "#087f78",
        mist: "#f3f7f9",
        line: "#dce7ec",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,42,67,.04), 0 10px 30px rgba(16,42,67,.06)",
        lift: "0 14px 40px rgba(16,42,67,.12)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
