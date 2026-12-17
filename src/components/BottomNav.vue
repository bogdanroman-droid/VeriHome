<script setup>
// Bara de jos din machete (Home, Favorite, ...): Acasă · AI · Mesaje · Favorite · Profil.
// Stă fixată la marginea de jos a ecranului; ecranul care o folosește lasă loc pentru ea (pb-24).
import { RouterLink, useRoute } from "vue-router"

// Ruta curentă, ca să evidențiem butonul ecranului pe care suntem.
const route = useRoute()

// icon: iconița goală; activeIcon: cea plină, pentru ecranul curent.
// AI nu are iconiță: în machetă e un cerc cu textul „AI”.
const items = [
  { to: "/home", label: "Acasă", icon: "bi-house", activeIcon: "bi-house-fill" },
  { to: "/ai", label: "AI" },
  { to: "/mesaje", label: "Mesaje", icon: "bi-chat-square", activeIcon: "bi-chat-square-fill" },
  { to: "/favorite", label: "Favorite", icon: "bi-heart", activeIcon: "bi-heart-fill" },
  { to: "/profil", label: "Profil", icon: "bi-person", activeIcon: "bi-person-fill" },
]

const isActive = function (item) {
  return route.path === item.to
}
</script>

<template>
  <!-- fixed inset-x-0 bottom-0: lipită jos, pe toată lățimea, și când derulezi pagina -->
  <nav class="fixed inset-x-0 bottom-0 border-t border-slate-300 bg-white">
    <ul class="mx-auto flex max-w-2xl items-center justify-around py-2">
      <li v-for="item of items" :key="item.to">
        <!-- RouterLink schimbă ecranul fără să reîncarce pagina; pune singur
             aria-current="page" pe linkul ecranului curent -->
        <RouterLink
          :to="item.to"
          class="flex flex-col items-center px-2 text-xs"
          :class="isActive(item) ? 'font-semibold text-brand' : 'text-slate-600'"
        >
          <span
            v-if="item.label === 'AI'"
            class="flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold"
            :class="isActive(item) ? 'border-brand bg-brand-light' : 'border-slate-600'"
          >
            AI
          </span>
          <template v-else>
            <i class="bi text-2xl" :class="isActive(item) ? item.activeIcon : item.icon"></i>
            <span>{{ item.label }}</span>
          </template>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
