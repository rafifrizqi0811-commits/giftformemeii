/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow:{ soft:"0 10px 30px rgba(255,96,150,.25)" },
    }
  },
  plugins: []
}
