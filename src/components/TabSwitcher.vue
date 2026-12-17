<script setup>
// Filele din macheta Favorite („Anunțuri” | „Căutări salvate”), cu cea activă subliniată.
// Se folosește cu v-model: <TabSwitcher v-model="activeTab" :tabs="tabs" />.
defineProps({
  tabs: { type: Array, required: true },       // [{ id: "listings", label: "Anunțuri" }, ...]
  modelValue: { type: String, required: true }, // id-ul filei active
})

const emit = defineEmits(["update:modelValue"])
</script>

<template>
  <div role="tablist" class="flex border-b border-slate-300">
    <!-- -mb-px: sublinierea filei active stă peste linia gri de dedesubt -->
    <button
      v-for="tab of tabs"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-selected="tab.id === modelValue"
      class="-mb-px flex-1 border-b-2 py-2 text-center"
      :class="tab.id === modelValue ? 'border-brand font-semibold text-brand' : 'border-transparent text-slate-600'"
      @click="emit('update:modelValue', tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
