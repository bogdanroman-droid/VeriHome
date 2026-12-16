---
name: deploy-pages
description: Publică aplicația pe GitHub Pages și verifică pagina live. Folosește-l doar când omul cere publicarea.
disable-model-invocation: true
---

# Publicarea pe GitHub Pages

**Commit, push pe main, apoi deschide pagina live și verific-o.**
Nimic roșu nu ajunge live și nimic nu se trimite cu --force.

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Rulează bin/check și testele din docs/testing.md. Ceva roșu
         → oprește-te și raportează; nu publica nimic.
- [ ] 2. Rulează git status. Un fișier la care nu te așteptai, sau ceva cu o
         parolă, o cheie sau un token → oprește-te și întreabă.
- [ ] 3. Fă commit cu un mesaj care spune ce s-a schimbat, apoi
         git push origin main. Push respins → raportează; nu forța.
- [ ] 4. Așteaptă rularea „pages build and deployment” pe GitHub
         (tab-ul Actions, cam un minut). A picat → raportează și oprește-te.
- [ ] 5. Deschide pagina live: https://<utilizator>.github.io/<repo>/login.html
         (nu există index.html în rădăcină). Arată versiunea veche
         → așteaptă un minut și reîncarcă (înapoi la 5). 404 → roagă omul să
         verifice Settings › Pages: Deploy from a branch, main, / (root).
- [ ] 6. Verific-o ca un utilizator: pagina și CSS-ul ei se încarcă, iar o
         linie din Comportamentul specificației funcționează.
- [ ] 7. Raportează: commit-ul, adresa live, ce ai verificat.
