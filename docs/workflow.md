# Flux de lucru

Cum ajunge o modificare de la o idee la branch-ul principal. Citește asta înainte de a deschide un
pull request sau de a face o lansare.

## Pentru fiecare sarcină

1. Scrie sau actualizează specificația în docs/specs/, pornind de la docs/specs/TEMPLATE.md.
2. Cere-i agentului mai întâi un plan, apoi codul.
3. Citește diff-ul, rulează proiectul, rulează bin/check (docs/testing.md).
4. Scrie ce s-a întâmplat în docs/ai-log.md.
5. Fă commit și push.

## Lansări

Publicarea e automată: fiecare push pe main rulează .github/workflows/static.yml,
care instalează Node 24, rulează `yarn install --immutable` și `yarn build`, apoi
publică dist/ pe GitHub Pages.

- O singură dată, pe GitHub: Settings > Pages > Source: GitHub Actions.
- Adresa: https://bogdanroman-droid.github.io/VeriHome/
- După un push: pe GitHub, tab-ul Actions arată rularea; când e verde,
  deschide adresa la 1280 px și la 375 px.
- vite.config.js păstrează `base: ""`, ca fișierele construite să se încarce din folderul /VeriHome/.
- `yarn install --immutable` pică dacă yarn.lock nu se potrivește cu package.json: după ce
  schimbi package.json, rulează `yarn install` în container și pune și yarn.lock în commit.
