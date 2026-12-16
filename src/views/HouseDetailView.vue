<script setup>
import { useRoute } from "vue-router"

const route = useRoute()
</script>

<template>
  <main class="p-6">
    <h1 class="text-2xl font-bold text-brand">Detalii casă</h1>
    <p class="text-slate-500">Anunțul {{ route.params.id }}</p>
  </main>
</template>
