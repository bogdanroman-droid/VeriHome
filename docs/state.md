# Stare

Agentul citește acest fișier primul, în fiecare sesiune. Păstrează-l scurt și actualizat:
el înlocuiește întrebarea „ce făceam?” de la începutul fiecărei conversații.

Actualizează-l la sfârșitul unei sesiuni de lucru. Șterge ce este terminat.

## În lucru

- Status 1: cel puțin 3 ecrane din machete în Vue (propuse: Login, Home, Favorite),
  fiecare cu specificația lui în docs/specs/ și cu ruta lui.
- Login: construit (LoginView, SocialLoginButton); așteaptă verificarea făcută de om a fiecărei
  linii din Comportamentul din docs/specs/login.md, la 375 px și la 1280 px.
- Urmează: specificațiile pentru Home și Favorite.
- Cel puțin 5 componente în src/components/, cu props și emits; deocamdată 1
  (SocialLoginButton).
- Publicarea: .github/workflows/static.yml încarcă dist/, dar nu rulează niciodată
  `yarn build`, iar dist/ e în .gitignore, deci pe GitHub Pages nu ajunge nimic.
- Skill-uri: în .agents/skills/ sunt skill-urile-exemplu ale cursului, traduse; lipsește un
  skill propriu al proiectului, iar AGENTS.md nu are linia pentru .agents/skills/.
- README.md are încă textul șablonului; îi lipsește adresa aplicației live.

## Întrebări deschise

- Unde rulează testele de browser (Playwright)? Containerul e Alpine, unde Playwright
  se instalează greu. Decide omul; decizia merge în docs/decisions.md.
- Ce bibliotecă de hartă și ce date pentru Map Explorer și scanarea zonei (de exemplu Leaflet
  cu OpenStreetMap)? Decide omul, înainte de specificația acestor ecrane.

## Propuneri respinse

Lucruri pe care agentul le-a propus și tu le-ai refuzat. Dacă le scrii aici, aceeași
propunere nu mai revine în sesiunea următoare.

- TODO: AAAA-LL-ZZ: propunerea și de ce a fost refuzată.
