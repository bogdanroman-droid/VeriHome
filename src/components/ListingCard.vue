<script setup>
// Cardul unui anunț, din machetele Home și Favorite: poza, titlul, tipul, orașul, prețul
// și o inimă. Pe Favorite are și o căsuță de bifat, pentru comparație.
// Cardul doar afișează și anunță clicurile; ecranul decide ce se întâmplă.
const props = defineProps({
  listing: { type: Object, required: true },  // un anunț din src/data/listings.js
  favorite: { type: Boolean, default: false }, // true: inima e plină și roșie
  selectable: { type: Boolean, default: false }, // true: apare căsuța de bifat
  selected: { type: Boolean, default: false }, // true: căsuța e bifată
})

// Fiecare eveniment trimite id-ul anunțului, ca ecranul să știe despre care e vorba.
const emit = defineEmits(["open", "toggle-favorite", "toggle-select"])

// 185000 -> „185.000 €”, cu punctul folosit în română pentru mii
const price = new Intl.NumberFormat("ro-RO").format(props.listing.price) + " €"
</script>

<template>
  <!-- Clic oriunde pe card: deschide anunțul. Inima și căsuța au .stop la clic,
       ca apăsarea lor să nu ajungă și la card (să nu deschidă anunțul).
       tabindex și Enter: cardul se poate deschide și din tastatură. -->
  <article
    tabindex="0"
    class="relative flex cursor-pointer gap-3 rounded-xl border border-slate-300 bg-white p-2 hover:bg-slate-50"
    @click="emit('open', listing.id)"
    @keydown.enter="emit('open', listing.id)"
  >
    <img :src="listing.image" :alt="listing.title" class="h-24 w-28 shrink-0 rounded-lg object-cover" />

    <!-- pr-8: textul nu intră sub inimă -->
    <div class="min-w-0 pr-8">
      <h2 class="font-semibold leading-tight">{{ listing.title }}</h2>
      <p class="mt-1 text-sm text-slate-600">{{ listing.type }} · {{ listing.city }}</p>
      <p class="mt-1 font-bold text-brand">{{ price }}</p>
    </div>

    <button
      type="button"
      class="absolute right-1 top-1 p-2 text-xl"
      :aria-label="favorite ? 'Scoate de la favorite' : 'Adaugă la favorite'"
      :aria-pressed="favorite"
      @click.stop="emit('toggle-favorite', listing.id)"
    >
      <i class="bi" :class="favorite ? 'bi-heart-fill text-red-600' : 'bi-heart text-slate-500'"></i>
    </button>

    <!-- v-if: căsuța există doar pe ecranele care o cer (Favorite).
         :checked coboară starea din ecran; @change anunță clicul, iar ecranul o schimbă. -->
    <label v-if="selectable" class="absolute bottom-1 right-1 p-2" @click.stop>
      <input
        type="checkbox"
        class="size-5 accent-brand"
        :checked="selected"
        aria-label="Selectează pentru comparație"
        @change="emit('toggle-select', listing.id)"
      />
    </label>
  </article>
</template>
