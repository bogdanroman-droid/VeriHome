---
name: browser-tests
description: Scrie și rulează testele Playwright pentru o specificație din docs/specs/, câte un test pentru fiecare linie din Comportament, după docs/testing.md. Folosește-l când utilizatorul cere să testezi o funcționalitate sau să verifici că merge. Un test rescris ca să treacă ascunde o funcționalitate stricată.
---

# Teste de browser pentru o specificație

**Un test care pică se raportează, nu se rescrie ca să treacă.** Nu modifica
nici aplicația: raportează ce e greșit și oprește-te.

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Citește docs/testing.md (Teste de browser) și specificația,
         docs/specs/<funcționalitate>.md. Nu există specificație → spune asta și oprește-te.
- [ ] 2. Playwright nu e instalat încă → arată comenzile de instalare
         din docs/testing.md și așteaptă aprobarea (e o dependență nouă).
- [ ] 3. Scrie tests/<funcționalitate>.spec.js: câte un test pentru fiecare linie din
         Comportament, numit după ea, cum spune docs/testing.md.
- [ ] 4. Are fiecare linie din Comportament testul ei, cu un expect care
         pică atunci când comportamentul e stricat? Nu → înapoi la 3.
- [ ] 5. Rulează testele cu comanda din docs/testing.md.
- [ ] 6. Raportează pentru fiecare linie din Comportament: a trecut sau a picat. Pentru
         fiecare eșec: ce se aștepta, ce s-a primit și ce pare greșit în aplicație.
