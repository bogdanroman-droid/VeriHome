---
name: project-status
description: Verifică stadiul proiectului VeriHome față de criteriile următorului
  Status și spune ce mai e de făcut, în ordine. Folosește-l când utilizatorul
  întreabă în ce stadiu e proiectul, ce mai are de făcut sau ce îi lipsește pentru
  Status. Fără el, răspunsul se bazează pe memorie, nu pe ce e de fapt în repo.

---

# Stadiul proiectului

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Nu modifica niciun fișier: doar citești și raportezi.
- [ ] 2. Citește starea: docs/state.md, git status, git log.
- [ ] 3. Rulează verificările: bin/check și docker compose exec app yarn build.
- [ ] 4. Numără ce există în repo:
   - ecranele care au specificație și nu mai sunt goale;
   - componentele cu defineProps și defineEmits;
   - o listă cu v-for dintr-un tablou de obiecte ținut în ref();
   - intrările din ai-log.md și din decisions.md;
   - dacă ultima rulare din Actions e verde, dacă site-ul live se deschide și dacă
     README.md are adresa lui.
- [ ] 5. Compară cu criteriile și punctajul de mai jos.
- [ ] 6. Raportează: un tabel pe criterii, apoi ce urmează, în ordine, cu „doar tu” separat
         de ce poate face agentul.

## Status 1: criteriile și punctajul

Sursa: cursul 6, slide-ul 29 (punctajul) și cursul 5, slide-urile 32–33 (detaliile), din
folderul curs/ (care nu e în git). 10 puncte, pe proiect, în repo-ul de pe GitHub.

| Criteriu | Puncte | Ce se cere |
| --- | --- | --- |
| Machetele în Excalidraw | 1 | toate ecranele, orientativ cel puțin 10, în docs/mockups/ |
| Repo-ul pentru agent | 1 | AGENTS.md la zi, docs/state.md, docs/decisions.md cu cel puțin 3 decizii, docs/specs/ pentru ecranele făcute, cel puțin un skill propriu în .agents/skills/, bin/check verde |
| Docker și GitHub Pages | 1 | pornește cu `docker compose up -d`; docs/dev-environment.md spune cum pornești și cum rulezi yarn în container; publicat prin workflow, cu adresa în README.md |
| Ecranele în Vue 3 și Tailwind | 2 | cel puțin 3 ecrane din machetă, fiecare cu ruta lui în Vue Router, `<script setup>`, fără Options API, bune la 375 și la 1280 px |
| Reactivitatea | 1,5 | un formular cu v-model; o listă cu v-for dintr-un tablou de obiecte ținut în ref, cu :key pe id; v-if; evenimente care schimbă ce se vede |
| Componentele | 2 | cel puțin 5 componente proprii, din blocurile care se repetă în machetă, cu props și emits |
| Toggl, ai-log, commit-urile | 1,5 | timpul în Toggl, cu raportul exportat; docs/ai-log.md cu cel puțin 5 intrări, fiecare cu „Verificat de mine” separat de „Verificat prin teste”; commit-uri regulate, cu mesaje clare |

Prezentarea orală, 10 minute, e condiția notei: aplicația live la 1280 și la 375 px, o
machetă lângă ecranul făcut după ea, o intrare din ai-log.md, o decizie din decisions.md și
de ce; apoi întrebări pe orice linie. Ce omul nu poate explica nu se punctează.

Doar omul: Toggl, ai-log.md, verificarea în browser, prezentarea.

La Status 2 (joi, 21 ianuarie 2027) se adaugă: computed și watch, Pinia, PWA, ESLint și
Prettier, lint în CI, guard-urile din repo. Scrie criteriile lui aici când apar la curs.
