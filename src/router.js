import { createRouter, createWebHashHistory } from "vue-router"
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

// One route per screen in docs/mockups/. Hash history, because GitHub Pages
// cannot serve the app's own paths and would answer them with 404.
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "login", component: LoginView },
    { path: "/home", name: "home", component: HomeView },
    { path: "/mesaje", name: "messages", component: MessagesView },
    { path: "/profil", name: "profile", component: ProfileView },
    { path: "/comparatie", name: "compare", component: CompareView },
    { path: "/casa/:id", name: "house", component: HouseDetailView },
    { path: "/scanare", name: "zone-scan", component: ZoneScanView },
    { path: "/filtre", name: "filters", component: FiltersView },
    { path: "/harta", name: "map", component: MapExplorerView },
    { path: "/favorite", name: "favorites", component: FavoritesView },
    { path: "/ai", name: "ai", component: AiAssistantView },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
})

export default router
