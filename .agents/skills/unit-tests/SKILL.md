---
name: unit-tests
description: Scrie și rulează teste unitare pentru funcțiile din js/ cu node:test, după docs/testing.md. Folosește-l când utilizatorul cere teste unitare sau modifică o funcție din js/. Un test îndoit ca să se potrivească cu codul ascunde bug-ul pe care ar trebui să-l prindă.
---

# Teste unitare pentru js/

**Testează codul așa cum e; nu-l modifica niciodată ca să treacă un test.**

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Citește docs/testing.md. Nu are secțiunea „Teste unitare” → propune-o pe
         cea de mai jos, așteaptă aprobarea, scrie-o acolo (înapoi la 1).
- [ ] 2. Poate fi încărcată fiecare funcție în Node așa cum e: exportată și
         fără să atingă document sau window când se încarcă fișierul?
         Nu → oprește-te. Spune ce mică schimbare ar face-o testabilă;
         omul decide, iar decizia merge în docs/decisions.md.
- [ ] 3. Scrie tests/unit/<fișier>.unit.js cu node:test și
         node:assert/strict: cazul normal, intrarea goală, un caz limită.
- [ ] 4. Rulează comanda din docs/testing.md.
- [ ] 5. Raportează: ce a trecut, ce a picat și ce nu e testat, și de ce. Pentru
         fiecare eșec: funcția, intrarea, ce se aștepta, ce s-a primit.

Secțiunea pentru docs/testing.md:

    ## Teste unitare
    - Testele stau în tests/unit/, numite <fișier>.unit.js, cu node:test
      (inclus în Node: fără dependență).
    - Rulare: node --test "tests/unit/*.unit.js"

Nu *.test.js sau *.spec.js: Playwright rulează orice fișier cu aceste nume.
