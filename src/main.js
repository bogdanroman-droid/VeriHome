// Punctul de intrare: index.html încarcă acest fișier cu <script type="module">.

// Întâi CSS-ul: Bootstrap Icons (clasele "bi bi-..."), apoi Tailwind și tema noastră.
import "bootstrap-icons/font/bootstrap-icons.css"
import "./style.css"

import { createApp } from "vue"
import App from "./App.vue"
import router from "./router.js"

// Creează aplicația Vue din componenta rădăcină, adaugă router-ul,
// apoi o desenează în <div id="app"> din index.html.
createApp(App).use(router).mount("#app")
