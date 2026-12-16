---
name: ai-log-draft
description: Pregătește ciorna intrării omului din docs/ai-log.md pentru această sesiune, cu ce a generat AI-ul, ce a scris omul, ce s-a verificat și ce s-a decis. Folosește-l când o sarcină e gata sau când utilizatorul cere intrarea din jurnalul AI. Un jurnal scris de agent încetează să mai fie relatarea omului.
---

# Ciorna intrării din jurnalul AI

**Nu scrie niciodată în docs/ai-log.md: dă ciorna în chat.** Omul
o corectează și o scrie el în fișier.

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Adună din această sesiune: fișierele pe care le-ai generat și ce
         unealtă ești, ce a schimbat sau a rescris omul, comenzile și
         testele care au rulat, propunerile refuzate, motivele date.
- [ ] 2. Scrie ciorna în chat, în acest format:

         ## AAAA-LL-ZZ: <sarcina>
         - Generat de AI: ...
         - Scris de mine: ...
         - Verificat de mine: ...
         - Verificat prin teste: ...
         - Decis: ...

- [ ] 3. Verificat de mine: doar ce a spus omul că a verificat cu mâna lui.
         Nu a spus nimic → [ce ai verificat tu însuți?]. Rezultatele testelor
         merg la Verificat prin teste, niciodată aici.
- [ ] 4. Decis: fiecare decizie, cu motivul omului. Niciun motiv în
         chat → [de ce?].
- [ ] 5. Încheie cu: „Corecteaz-o, apoi scrie-o tu în docs/ai-log.md.”
