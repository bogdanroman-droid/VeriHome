<script setup>
// Ecranul Favorite: ecranul 10 din docs/mockups/, specificația în docs/specs/favorite.md.
import { ref, computed } from "vue"
import { useRouter } from "vue-router"
import listings from "../data/listings.js"
import { loadFavoriteIds, saveFavoriteIds } from "../data/favorites.js"
import TabSwitcher from "../components/TabSwitcher.vue"
import ListingCard from "../components/ListingCard.vue"
import BottomNav from "../components/BottomNav.vue"

const router = useRouter()

const tabs = [
  { id: "listings", label: "Anunțuri" },
  { id: "searches", label: "Căutări salvate" },
]

// Căutările salvate sunt deocamdată doar de test: nu se pot deschide, adăuga sau șterge.
const savedSearches = [
  "Apartament 2 camere, Cluj, sub 120.000 €",
  "Casă cu grădină, Timișoara",
  "Garaj, Iași, sub 20.000 €",
]

const activeTab = ref("listings")          // fila afișată (v-model pe TabSwitcher)
const favoriteIds = ref(loadFavoriteIds()) // id-urile puse la favorite din Home
const selectedIds = ref([])                // id-urile bifate pentru comparație
const notice = ref("")                     // mesajul de sub listă; "" înseamnă niciun mesaj

// Anunțurile întregi ale căror id-uri sunt la favorite, în ordinea din listings.js
const favoriteListings = computed(function () {
  return listings.filter(function (listing) {
    return favoriteIds.value.includes(listing.id)
  })
})

// Apelată de ListingCard prin „toggle-favorite”: aici inima e mereu plină,
// deci apăsarea ei scoate anunțul din favorite (și din selecție) și salvează.
const removeFavorite = function (id) {
  favoriteIds.value = favoriteIds.value.filter(function (favoriteId) {
    return favoriteId !== id
  })
  selectedIds.value = selectedIds.value.filter(function (selectedId) {
    return selectedId !== id
  })
  saveFavoriteIds(favoriteIds.value)
}

// Apelată de ListingCard prin „toggle-select”: bifează sau debifează anunțul.
const toggleSelect = function (id) {
  notice.value = ""
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter(function (selectedId) {
      return selectedId !== id
    })
  } else {
    selectedIds.value = [...selectedIds.value, id]
  }
}

// „Compară selectate”: duce la /comparatie?ids=1,4 cu anunțurile bifate.
const compareSelected = function () {
  if (selectedIds.value.length < 2) {
    notice.value = "Selectează cel puțin două anunțuri."
    return
  }
  router.push({ name: "compare", query: { ids: selectedIds.value.join(",") } })
}

const openListing = function (id) {
  router.push({ name: "house", params: { id } })
}
</script>

<template>
  <!-- pb-24: loc sub listă pentru bara de jos, care stă fixată peste pagină -->
  <main class="min-h-screen bg-slate-50 pb-24">
    <div class="mx-auto max-w-2xl space-y-4 p-4">
      <h1 class="text-2xl font-bold">Favorite</h1>

      <TabSwitcher v-model="activeTab" :tabs="tabs" />

      <!-- Fila „Anunțuri” -->
      <template v-if="activeTab === 'listings'">
        <template v-if="favoriteListings.length > 0">
          <ul class="space-y-3">
            <li v-for="listing of favoriteListings" :key="listing.id">
              <ListingCard
                :listing="listing"
                favorite
                selectable
                :selected="selectedIds.includes(listing.id)"
                @toggle-favorite="removeFavorite"
                @toggle-select="toggleSelect"
                @open="openListing"
              />
            </li>
          </ul>

          <p v-if="notice" class="text-sm text-red-600">{{ notice }}</p>

          <button
            type="button"
            class="w-full rounded-lg border border-brand bg-brand-light py-2 text-lg font-semibold"
            @click="compareSelected"
          >
            Compară selectate
          </button>
        </template>

        <p v-else class="py-8 text-center text-slate-600">
          Nu ai anunțuri favorite. Apasă inima de pe un anunț din Home.
        </p>
      </template>

      <!-- Fila „Căutări salvate” -->
      <ul v-else class="space-y-3">
        <li
          v-for="search of savedSearches"
          :key="search"
          class="flex items-center gap-3 rounded-xl border border-slate-300 bg-white p-3"
        >
          <i class="bi bi-search text-slate-500"></i>
          <span>{{ search }}</span>
        </li>
      </ul>
    </div>

    <BottomNav />
  </main>
</template>
