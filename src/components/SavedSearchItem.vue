<script setup>
// Un rând din fila „Căutări salvate” de pe ecranul Favorite: lupa, textul căutării și un X.
// Părintele îl repetă cu v-for, câte unul pentru fiecare căutare.
defineProps({
  search: { type: Object, required: true }, // { id: 1, text: "Apartament 2 camere, ..." }
})

// La X, componenta nu șterge nimic singură (lista e a părintelui): doar anunță
// „remove” cu id-ul căutării, iar părintele o scoate din lista lui.
const emit = defineEmits(["remove"])
</script>

<template>
  <li class="flex items-center gap-3 rounded-xl border border-slate-300 bg-white p-3">
    <i class="bi bi-search text-slate-500"></i>
    <span class="flex-1">{{ search.text }}</span>
    <button
      type="button"
      class="px-1 text-xl text-slate-500 hover:text-red-600"
      :aria-label="'Șterge căutarea ' + search.text"
      @click="emit('remove', search.id)"
    >
      <i class="bi bi-x-lg"></i>
    </button>
  </li>
</template>
