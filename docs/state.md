# Stare

Agentul citește acest fișier primul, în fiecare sesiune. Păstrează-l scurt și actualizat:
el înlocuiește întrebarea „ce făceam?” de la începutul fiecărei conversații.

Actualizează-l la sfârșitul unei sesiuni de lucru. Șterge ce este terminat.

## În lucru

- Status 1: cel puțin 3 ecrane din machete în Vue (propuse: Login, Home, Favorite),
  fiecare cu specificația lui în docs/specs/ și cu ruta lui.
- Login: construit și verificat (docs/specs/login.md, toate liniile bifate).
- Home și Favorite: construite după docs/specs/home.md și docs/specs/favorite.md (aprobate);
  `yarn build` trece. Așteaptă verificarea făcută de om a fiecărei linii din Comportament,
  la 375 px și la 1280 px.
- Componente în src/components/: 5 (SocialLoginButton, BottomNav, SearchBar, ListingCard,
  TabSwitcher).
- Publicarea: reparată local (commit d849152: build în workflow, `base` în Vite, vue-router
  înapoi în package.json), încă netrimisă pe GitHub. Rămân: `git pull --rebase` (pe GitHub
  e commit-ul 972a32d, cu un .github/workflows/main.yml de o linie), push, Settings > Pages >
  Source: GitHub Actions, apoi rularea verde în Actions și site-ul deschis.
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
