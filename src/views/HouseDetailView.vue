<script setup>
import { useRoute } from "vue-router"

// Ruta curentă; route.params.id este :id din /casa/:id (src/router.js).
const route = useRoute()
</script>

<template>
  <!-- Ecran provizoriu, până are specificația lui în docs/specs/ -->
  <main class="p-6">
    <h1 class="text-2xl font-bold text-brand">Detalii casă</h1>
    <p class="text-slate-500">Anunțul {{ route.params.id }}</p>
  </main>
</template>
