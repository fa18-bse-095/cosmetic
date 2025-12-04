/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode:"class",
  theme: {
    extend: {
      colors:{
        primary:"#fea928",
        secondry:"#ed8900",
        Tertiary:"#f5bc73"
      },
      container:{
        center:"true",
        padding:{
          DEFAULT:"1rem",
          sm:"3rem",
        },
      },
    },
  },
  plugins: [],
}