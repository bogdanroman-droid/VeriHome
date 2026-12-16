import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  // Căi relative în build, ca aplicația să meargă la https://<utilizator>.github.io/VeriHome/
  // și nu doar în rădăcina unui domeniu.
  base: "",
  plugins: [
    // Compilează fișierele .vue. optionsAPI: false scoate Options API
    // (export default { data() }): proiectul folosește doar <script setup>.
    vue({ features: { optionsAPI: false } }),
    // Generează doar clasele Tailwind folosite în index.html și în src/.
    tailwindcss(),
  ],
})
