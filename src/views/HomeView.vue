<script setup>
// Ecranul Home: ecranul 2 din docs/mockups/, specificația în docs/specs/home.md.
import { ref, computed } from "vue"
import { useRouter } from "vue-router"
import listings from "../data/listings.js"
import { loadFavoriteIds, saveFavoriteIds } from "../data/favorites.js"
import SearchBar from "../components/SearchBar.vue"
import ListingCard from "../components/ListingCard.vue"
import BottomNav from "../components/BottomNav.vue"

const router = useRouter()

const query = ref("")                     // textul din bara de căutare (v-model)
const favoriteIds = ref(loadFavoriteIds()) // id-urile cu inima plină, citite din localStorage
const notice = ref("")                    // mesajul „în curând”; "" înseamnă niciun mesaj

// Pregătește un text pentru comparare: litere mici și fără diacritice,
// ca „CASA”, „casa” și „casă” să fie același lucru.
// normalize("NFD") desparte „ă” în „a” + semnul de deasupra; replace() șterge semnele.
const simplify = function (text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim()
}

// computed: o valoare calculată din alte date reactive. Vue o recalculează singur
// de fiecare dată când se schimbă query, deci lista se filtrează pe măsură ce scrii.
const visibleListings = computed(function () {
  const searched = simplify(query.value)
  if (searched === "") {
    return listings
  }
  // Textul căutat poate fi în tip („garaj”), în titlu sau în oraș („Iasi”)
  return listings.filter(function (listing) {
    return simplify(listing.type + " " + listing.title + " " + listing.city).includes(searched)
  })
})

// Apelată de ListingCard prin „toggle-favorite”: pune sau scoate anunțul din favorite
// și salvează imediat, ca să rămână după reîncărcarea paginii.
const toggleFavorite = function (id) {
  if (favoriteIds.value.includes(id)) {
    favoriteIds.value = favoriteIds.value.filter(function (favoriteId) {
      return favoriteId !== id
    })
  } else {
    favoriteIds.value = [...favoriteIds.value, id]
  }
  saveFavoriteIds(favoriteIds.value)
}

// Apelată de ListingCard prin „open”: deschide ecranul de detaliu, /casa/<id>.
const openListing = function (id) {
  router.push({ name: "house", params: { id } })
}

const openMenu = function () {
  notice.value = "Meniul va fi disponibil în curând."
}
</script>

<template>
  <!-- pb-24: loc sub listă pentru bara de jos, care stă fixată peste pagină -->
  <main class="min-h-screen bg-slate-50 pb-24">
    <!-- max-w-2xl mx-auto: pe telefon ocupă toată lățimea; pe ecran mare rămâne o coloană centrată -->
    <div class="mx-auto max-w-2xl space-y-4 p-4">
      <header class="flex items-center gap-3">
        <button type="button" class="text-3xl" aria-label="Meniu" @click="openMenu">
          <i class="bi bi-list"></i>
        </button>
        <SearchBar v-model="query" placeholder="Caută casă, apartament, garaj..." class="flex-1" />
      </header>

      <p v-if="notice" class="text-sm text-brand">{{ notice }}</p>

      <!-- v-if / v-else: fie lista, fie mesajul că nu s-a găsit nimic -->
      <ul v-if="visibleListings.length > 0" class="space-y-3">
        <li v-for="listing of visibleListings" :key="listing.id">
          <ListingCard
            :listing="listing"
            :favorite="favoriteIds.includes(listing.id)"
            @toggle-favorite="toggleFavorite"
            @open="openListing"
          />
        </li>
      </ul>
      <p v-else class="py-8 text-center text-slate-600">Niciun anunț nu se potrivește căutării.</p>
    </div>

    <BottomNav />
  </main>
</template>
