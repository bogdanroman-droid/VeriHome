<script setup>
// Bara de căutare cu lupă din macheta Home. Se folosește cu v-model:
// <SearchBar v-model="query" />. v-model pe o componentă înseamnă exact perechea de mai jos:
// prop-ul modelValue coboară textul, evenimentul update:modelValue urcă textul nou.
defineProps({
  modelValue: { type: String, default: "" },   // textul afișat în câmp
  placeholder: { type: String, default: "" },  // textul gri, când câmpul e gol
})

const emit = defineEmits(["update:modelValue"])
</script>

<template>
  <!-- label: un clic oriunde în bară, inclusiv pe lupă, pune cursorul în câmp -->
  <label class="flex items-center gap-2 rounded-lg border border-slate-800 bg-white px-3 py-2">
    <i class="bi bi-search text-slate-500"></i>
    <!-- Componenta nu își schimbă prop-ul: anunță textul nou, iar părintele îl salvează.
         @input rulează la fiecare literă, deci lista se filtrează pe măsură ce scrii. -->
    <input
      :value="modelValue"
      type="search"
      :placeholder="placeholder"
      :aria-label="placeholder"
      class="w-full bg-transparent outline-none"
      @input="emit('update:modelValue', $event.target.value)"
    />
  </label>
</template>
