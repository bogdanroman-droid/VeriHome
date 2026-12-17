---
name: deploy-pages
description: Pregătește publicarea aplicației pe GitHub Pages și verifică pagina live după push. Folosește-l doar când omul cere publicarea.
disable-model-invocation: true
---

# Publicarea pe GitHub Pages

**Omul face commit-ul și push-ul; agentul verifică înainte și după.**
Nimic roșu nu ajunge live și nimic nu se trimite cu --force.

Publicarea e automată: un push pe main rulează .github/workflows/static.yml, care face
`yarn install --immutable` și `yarn build`, apoi publică dist/ (docs/workflow.md).

Copiază această listă în răspunsul tău și bifeaz-o pe măsură ce avansezi:

- [ ] 1. Rulează bin/check, `docker compose exec app yarn build` și
         `docker compose exec app yarn install --immutable` (ce rulează și GitHub).
         Ceva roșu → oprește-te și raportează; nu propune publicarea.
- [ ] 2. Rulează git status și `git status -sb` (ahead/behind față de origin/main).
         Un fișier la care nu te așteptai, sau ceva cu o parolă, o cheie sau un token
         → oprește-te și întreabă. .yarn/install-state.gz nu intră în commit.
- [ ] 3. Dă-i omului fișierele și mesajul de commit (docs/conventions.md), plus comenzile:
         `git pull --rebase origin main`, apoi `git push origin main`. Nu le rula tu.
- [ ] 4. După push: ultima rulare „Deploy static content to Pages”
         (https://api.github.com/repos/bogdanroman-droid/VeriHome/actions/runs?per_page=3)
         e pe commit-ul nou și are conclusion success. failure → citește pașii jobului
         (.../actions/runs/<id>/jobs), spune care pas a picat și oprește-te.
- [ ] 5. Deschide https://bogdanroman-droid.github.io/VeriHome/: pagina, JS-ul și CSS-ul din
         ./assets/ răspund 200. Versiune veche → așteaptă un minut și reîncarcă
         (înapoi la 5). 404 → roagă omul să verifice Settings › Pages › Source: GitHub Actions.
- [ ] 6. Verific-o ca un utilizator: o linie din Comportamentul unei specificații
         funcționează pe site.
- [ ] 7. Raportează: commit-ul, adresa live, ce ai verificat.
