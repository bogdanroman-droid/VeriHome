# VeriHome

Aplicație web, gândită întâi pentru telefon, pentru cei care caută o casă sau un
apartament: anunțuri, hartă, filtre, comparație, scanarea zonei și un asistent AI.
Proiect individual la cursul „Tehnologii și aplicații web”.

## Nestandard
- Totul rulează în Docker: `docker compose up -d`, apoi `yarn` doar în container
  (`docker compose exec app yarn ...`). Niciodată npm sau yarn direct pe Windows.
- Yarn 4 cu node_modules; versiunea vine din package.json, prin Corepack.
- Vue 3 doar cu Composition API și `<script setup>`, în JavaScript, fără TypeScript.
  Niciodată Options API (`export default { data() }`): e dezactivat în vite.config.js.
- Stiluri doar cu clase Tailwind 4; iconițe din Bootstrap Icons.
- Vue Router cu `createWebHashHistory`, pentru că aplicația e publicată pe GitHub Pages.

## Structură
src/views/ ecranele, câte unul pe rută · src/components/ blocurile refolosite ·
.docker/ imaginea Node · docs/ memoria proiectului

## Unde să cauți
- docs/state.md: primul, în fiecare sesiune
- docs/hard-rules.md: înainte să modifici orice fișier
- docs/dev-environment.md: cum se pornește proiectul
- docs/testing.md: înainte să spui că ceva funcționează
- docs/architecture.md: înainte să adaugi un modul sau să schimbi felul în care se leagă părțile
- docs/conventions.md: înainte să scrii cod sau să faci commit
- docs/workflow.md: înainte să deschizi un pull request sau să faci o lansare (release)
- docs/decisions.md: înainte să redeschizi o decizie
- docs/specs/: specificația, înainte să construiești ceva
- docs/mockups/: machetele Excalidraw ale celor 11 ecrane, înainte să construiești un ecran
- docs/ai-log.md: jurnalul AI al omului; citește-l, nu-l edita niciodată
- .agents/skills/: procedurile, câte un folder fiecare; citește descrierea din capul fiecărui SKILL.md și urmează-l pe cel care se potrivește sarcinii
