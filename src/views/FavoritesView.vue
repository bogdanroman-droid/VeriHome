<script setup>
// Ecranul Favorite: ecranul 10 din docs/mockups/, specificația în docs/specs/favorite.md.
import { ref, computed } from "vue"
import { useRouter } from "vue-router"
import listings from "../data/listings.js"
import { loadFavoriteIds, saveFavoriteIds } from "../data/favorites.js"
import TabSwitcher from "../components/TabSwitcher.vue"
import ListingCard from "../components/ListingCard.vue"
import BottomNav from "../components/BottomNav.vue"
import SavedSearchItem from "../components/SavedSearchItem.vue"

const router = useRouter()

const tabs = [
  { id: "listings", label: "Anunțuri" },
  { id: "searches", label: "Căutări salvate" },
]

// Căutările salvate, de test: un tablou de obiecte ținut în ref(), ca Vue să redeseneze
// lista când ștergem o căutare. Fiecare are un id, folosit ca :key în v-for.
// Ștergerea nu se salvează: la reîncărcarea paginii lista pornește din nou de aici.
const savedSearches = ref([
  { id: 1, text: "Apartament 2 camere, Cluj, sub 120.000 €" },
  { id: 2, text: "Casă cu grădină, Timișoara" },
  { id: 3, text: "Garaj, Iași, sub 20.000 €" },
])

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

// Apelată de SavedSearchItem prin „remove”: păstrează toate căutările, în afară de cea cu id-ul primit.
// filter() face un tablou nou; îl punem în .value, iar Vue redesenează lista.
const removeSearch = function (id) {
  savedSearches.value = savedSearches.value.filter(function (search) {
    return search.id !== id
  })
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

      <!-- Fila „Căutări salvate”: lista, sau mesajul când le-ai șters pe toate -->
      <template v-else>
        <!-- :key="search.id": Vue știe care rând e care, deci la ștergere scoate exact rândul acela -->
        <ul v-if="savedSearches.length > 0" class="space-y-3">
          <SavedSearchItem
            v-for="search of savedSearches"
            :key="search.id"
            :search="search"
            @remove="removeSearch"
          />
        </ul>
        <p v-else class="py-8 text-center text-slate-600">Nu ai căutări salvate.</p>
      </template>
    </div>

    <BottomNav />
  </main>
</template>
