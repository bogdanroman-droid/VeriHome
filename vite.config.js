import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  // optionsAPI: false: doar Composition API; o componentă cu data() nu mai funcționează.
  plugins: [vue({ features: { optionsAPI: false } }), tailwindcss()],
  // base "": adresele din dist/index.html sunt relative ("./assets/..."), deci fișierele se
  // încarcă și din folderul /VeriHome/ de pe GitHub Pages, și de pe localhost.
  base: "",
})
