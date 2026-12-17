# Arhitectură

Cum se leagă părțile principale. Citește asta înainte de a adăuga un modul sau de a schimba
felul în care părțile comunică între ele. Descrie forma, nu fiecare fișier.

## Părți

- index.html: o pagină aproape goală, cu `<div id="app">`; încarcă src/main.js.
- src/main.js: creează aplicația Vue, adaugă router-ul și o montează pe #app.
- src/App.vue: componenta rădăcină; afișează doar `<RouterView />`.
- src/router.js: câte o rută pentru fiecare ecran din docs/mockups/, cu hash history.
- src/views/: câte un ecran pentru fiecare rută (LoginView, HomeView, ...), numit `<Nume>View.vue`.
- src/components/: blocurile care se repetă în machete (cardul de casă, bara de jos,
  bara de căutare, ...), folosite de ecrane.
- src/style.css: Tailwind și tema proiectului (`@theme`, culorile `brand`).
- .docker/ și compose.yaml: containerul de dezvoltare (Node 24, Yarn 4).
- .github/workflows/: construiește aplicația și o publică pe GitHub Pages.

## Cum se leagă

- Browserul deschide index.html, care încarcă main.js; main.js montează App.vue.
- Router-ul citește adresa de după `#` și pune ecranul potrivit în `<RouterView />`.
  Un ecran trece la altul cu `<RouterLink>` sau cu `router.push()`.
- Un ecran trimite date unei componente prin props; componenta anunță înapoi
  ce a făcut utilizatorul prin emits. O componentă nu își modifică niciodată props-urile.
- Vite construiește totul (pluginurile vue și tailwindcss) în dist/; workflow-ul
  publică dist/ pe GitHub Pages la fiecare push pe main.

## Date

- Fără server și fără bază de date în semestrul 1: GitHub Pages servește doar fișiere statice.
- Datele de test (case, mesaje) stau în ecrane, ca tablouri de obiecte în `ref()`;
  fiecare ecran își deține și își modifică propriile date.
- Excepția: datele de care au nevoie mai multe ecrane stau în src/data/. Anunțurile de test
  (src/data/listings.js) sunt o listă fixă, folosită de Home și de Favorite.
- Favoritele sunt id-uri în localStorage (src/data/favorites.js, cheia `verihome-favorites`).
  Fiecare ecran le citește când se deschide și le salvează la fiecare schimbare.
- Pozele de test sunt în public/images/ și se leagă cu `import.meta.env.BASE_URL`,
  ca să se găsească și pe GitHub Pages.
- Login-ul, asistentul AI și mesajele sunt simulate. Nimic secret (chei API,
  parole) nu intră în frontend: tot ce e acolo este public.
- Planificat: Pinia pentru datele comune mai multor ecrane (favorite, filtre, utilizatorul),
  la Status 2; un backend cu Sequelize și MySQL în semestrul 2.

## Ce nu își are locul aici

Cum se pornește proiectul (docs/dev-environment.md) și de ce a fost făcută o alegere
(docs/decisions.md).
