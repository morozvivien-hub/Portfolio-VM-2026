/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./sections/**/*.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Add your custom fonts here
      },
      colors: {
        // Add your brand colors here
      },
    },
  },
  plugins: [],
}
