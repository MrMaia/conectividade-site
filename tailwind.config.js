/** @type {import('tailwindcss').Config} */
module.exports = {
  // O site.js precisa entrar aqui: ele adiciona classes via classList.toggle
  // (bg-white, shadow-md, text-slate-700...). Sem isso o header quebra ao rolar.
  content: ["./index.html", "./404.html", "./assets/js/site.js"],
  theme: {
    extend: {
      colors: {
        brand: { light: "#c41a47", DEFAULT: "#a91339", dark: "#7d0e2a" },
        gold: { DEFAULT: "#e0a82e" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
