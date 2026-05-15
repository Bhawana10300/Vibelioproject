module.exports = {
  darkMode: 'class', // This is the magic line
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#2e303e",
      }
    },
  },
  plugins: [],
}