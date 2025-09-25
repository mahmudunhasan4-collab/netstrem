module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E293B",
        secondary: "#475569",
        accent: "#3B82F6",
        background: "#0F172A",
        textPrimary: "#F8FAFC"
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};