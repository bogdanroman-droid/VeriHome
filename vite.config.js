import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  // Relative paths, so the build works under https://<user>.github.io/VeriHome/
  base: "",
  plugins: [vue({ features: { optionsAPI: false } }), tailwindcss()],
})
