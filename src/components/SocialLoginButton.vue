<script setup>
// Un rând din „Intră cu:” de pe ecranul de login: o iconiță și numele unui furnizor.
// Părintele îl repetă cu v-for, câte unul pentru fiecare furnizor.

// Props: datele pe care părintele le trimite în jos, ca atribute (:name="...").
// Componenta doar le afișează și nu le modifică niciodată.
defineProps({
  name: { type: String, required: true },  // „Google”, afișat și trimis înapoi la clic
  icon: { type: String, required: true },  // clasa din Bootstrap Icons, de exemplu "bi-google"
  color: { type: String, default: "" },    // clasa Tailwind de culoare pentru iconiță
})

// Emits: evenimentele pe care componenta le trimite în sus, către părinte.
// Ea doar anunță clicul; părintele decide ce se întâmplă (@select="...").
const emit = defineEmits(["select"])
</script>

<template>
  <!-- type="button": într-un <form>, un buton fără el ar trimite formularul -->
  <button
    type="button"
    class="flex w-full items-center gap-4 rounded-lg px-3 py-2 text-left hover:bg-slate-100"
    @click="emit('select', name)"
  >
    <!-- :class cu un tablou: ambele clase din props se adaugă la "bi text-2xl" -->
    <i class="bi text-2xl" :class="[icon, color]"></i>
    <span>{{ name }}</span>
  </button>
</template>
