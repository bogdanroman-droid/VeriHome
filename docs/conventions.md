# Convenții

Cum se scrie codul și cum se fac commit-urile aici. Citește asta înainte de a scrie cod sau
de a face un commit.

## Limbă

- În română: comentariile din cod, fișierele din docs/ (inclusiv specificațiile),
  skill-urile din .agents/skills/, mesajele de commit și textul pe care îl vede utilizatorul
  în aplicație.
- În engleză: numele din cod (variabile, funcții, componente, fișiere), ca în exemplele
  cursului și ca în Vue însuși (ref, v-model, router.push).

## Stilul codului

- Încă nu există formatter sau linter (ESLint și Prettier vin la Status 2).
  .editorconfig fixează UTF-8, sfârșit de linie LF, indentare cu 2 spații.
- Vue 3 cu Composition API și `<script setup>`, în JavaScript (fără TypeScript).
  Niciodată Options API (`export default { data() }`): e dezactivat în
  vite.config.js, iar o componentă scrisă așa nu se actualizează pe ecran.
- Datele reactive cu `ref()`; în script le citești și le scrii ca `.value`.
- Ghilimele duble, fără punct și virgulă, ca în fișierele existente.
- Stilurile cu clase Tailwind în template; `<style scoped>` doar pentru ce
  Tailwind nu poate face. Culorile din temă (`bg-brand`, `text-brand`).
- Iconițe din Bootstrap Icons: `<i class="bi bi-heart"></i>`.
- Numele componentelor au două cuvinte, în PascalCase: `HouseCard.vue`, nu `Card.vue`.
  Ecranele se termină în `View`: `HomeView.vue`.
- Fiecare ecran funcționează la 375 px și la 1280 px: întâi pentru telefon, apoi ecrane mai mari
  cu prefixele `md:` și `lg:`.

## Branch-uri

main se construiește întotdeauna și e ce arată GitHub Pages: fiecare push pe main publică.
Faci push doar după ce `bin/check` e verde și `yarn build` trece.

## Mesaje de commit

O singură linie, la imperativ, sub 72 de caractere, care spune ce s-a schimbat:
„Adaugă ecranul de login”, „Repară workflow-ul de publicare”. Câte un commit pentru fiecare
pas terminat, nu unul singur la sfârșitul zilei.
