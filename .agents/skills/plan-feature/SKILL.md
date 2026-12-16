---
name: plan-feature
description: Scrie planul de construire a unei funcționalități pornind de la specificația ei din docs/specs/, cu fișierele atinse, pașii și ce rămâne deoparte. Folosește-l când utilizatorul cere să construiești, să implementezi sau să adaugi o funcționalitate care are specificație. Codul scris înainte ca planul să fie aprobat e mai greu de verificat și se îndepărtează de specificație.
---

# Planificarea unei funcționalități

**Arată planul și oprește-te: niciun cod până când omul nu îl aprobă.**

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Citește specificația, docs/specs/<funcționalitate>.md. Nu există →
         spune asta și propune să fie scrisă întâi; oprește-te. Statusul e încă
         „ciornă” → întreabă dacă omul a aprobat-o.
- [ ] 2. Citește ce indică AGENTS.md pentru cod: docs/state.md,
         docs/hard-rules.md, docs/conventions.md, docs/decisions.md.
- [ ] 3. Scrie planul în chat: fișierele de creat sau de modificat,
         câte o linie despre motiv; pașii, în ordine; ce nu vei face
         (din „În afara scopului”).
- [ ] 4. Are fiecare linie din Comportament un pas care o face să funcționeze?
         Nu → înapoi la 3.
- [ ] 5. Există un fișier sau un pas de care nu are nevoie nicio linie din Comportament?
         Da → scoate-l (înapoi la 3).
- [ ] 6. O bibliotecă sau o unealtă nouă → o întrebare în plan, nu un pas.
- [ ] 7. Arată planul și oprește-te: „Aprobă-l sau spune-mi ce să schimb.”

După aprobare, construiește ce spune planul. O schimbare a planului se cere
întâi, nu se face direct.
