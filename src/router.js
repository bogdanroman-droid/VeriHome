import { createRouter, createWebHashHistory } from "vue-router"

// Toate ecranele aplicației, câte un fișier în src/views/.
import LoginView from "./views/LoginView.vue"
import HomeView from "./views/HomeView.vue"
import MessagesView from "./views/MessagesView.vue"
import ProfileView from "./views/ProfileView.vue"
import CompareView from "./views/CompareView.vue"
import HouseDetailView from "./views/HouseDetailView.vue"
import ZoneScanView from "./views/ZoneScanView.vue"
import FiltersView from "./views/FiltersView.vue"
import MapExplorerView from "./views/MapExplorerView.vue"
import FavoritesView from "./views/FavoritesView.vue"
import AiAssistantView from "./views/AiAssistantView.vue"

const router = createRouter({
  // Hash history: adresele arată ca /#/home. Tot ce e după "#" rămâne în browser,
  // deci GitHub Pages servește mereu index.html și nu răspunde niciodată cu 404,
  // nici după un refresh pe un ecran.
  history: createWebHashHistory(),

  // Câte o rută pentru fiecare ecran din docs/mockups/: adresă -> componentă.
  // Numele (name) permite navigarea din cod fără să scrii adresa: router.push({ name: "home" }).
  routes: [
    { path: "/", name: "login", component: LoginView },
    { path: "/home", name: "home", component: HomeView },
    { path: "/mesaje", name: "messages", component: MessagesView },
    { path: "/profil", name: "profile", component: ProfileView },
    { path: "/comparatie", name: "compare", component: CompareView },
    // :id e un parametru de rută: /casa/7 deschide casa cu id-ul 7 (route.params.id).
    { path: "/casa/:id", name: "house", component: HouseDetailView },
    { path: "/scanare", name: "zone-scan", component: ZoneScanView },
    { path: "/filtre", name: "filters", component: FiltersView },
    { path: "/harta", name: "map", component: MapExplorerView },
    { path: "/favorite", name: "favorites", component: FavoritesView },
    { path: "/ai", name: "ai", component: AiAssistantView },
    // Orice altă adresă duce înapoi la ecranul de login.
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
})

export default router
