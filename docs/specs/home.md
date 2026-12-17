# Home

Status: aprobată · Responsabil: Bogdan

Ecranul 2 din docs/mockups/. Ruta: `#/home` (HomeView).

## Scop

Ecranul pe care ajunge cineva după login: vede lista de anunțuri, caută după tipul de
imobil (casă, apartament, garaj...), pune anunțurile care îi plac la Favorite și trece
la celelalte ecrane din bara de jos. Încă nu există server, deci anunțurile sunt date de test din cod.

## În afara scopului

- Un server, o bază de date sau un API: anunțurile sunt o listă fixă în cod.
- Filtre după preț, suprafață, camere sau oraș: acestea țin de ecranul Filtre.
- Sortarea listei, paginarea și „încarcă mai multe”.
- Salvarea căutării (lista de căutări salvate din Favorite e fixă, de test).
- Sugestii sau autocompletare în bara de căutare, istoricul căutărilor.
- Un meniu lateral real în spatele butonului ☰.
- Harta, poze multiple pe card (carusel) și poze încărcate de pe internet: fiecare
  anunț are o singură poză locală, de test.
- Conținutul ecranelor spre care duc cardurile și bara de jos (detaliu casă, AI, Mesaje,
  Profil): aici contează doar că se ajunge la adresa lor.
- Guard-uri pe rute: `#/home` se deschide și fără login (guard-urile vin la Status 2).

## Comportament

Datele de test: cel puțin 6 anunțuri, printre care cel puțin o casă, un apartament și
un garaj. Textul de pe ecran este în română; etichetele din machetă sunt traduse.

- [ ] Dat fiind că deschid `#/home`, văd sus butonul ☰, bara de căutare cu lupă și textul
      „Caută casă, apartament, garaj...”, dedesubt lista de anunțuri, iar jos bara cu
      Acasă, AI, Mesaje, Favorite și Profil, cu Acasă evidențiat.
- [ ] Fiecare card din listă arată o poză, titlul, tipul imobilului, prețul în euro,
      orașul și o inimă goală.
- [ ] Când scriu „casa” în bara de căutare, lista arată, pe măsură ce scriu, doar casele;
      la „apartament”, doar apartamentele; la „garaj”, doar garajele.
- [ ] Căutarea nu ține cont de majuscule și diacritice: „CASA”, „casa” și „casă” dau
      aceeași listă.
- [ ] Căutarea găsește textul și în titlu sau în oraș: dacă scriu numele unui oraș din
      datele de test, văd doar anunțurile din acel oraș.
- [ ] Dat fiind că am scris un text care nu se potrivește cu niciun anunț, văd
      „Niciun anunț nu se potrivește căutării.” în locul listei.
- [ ] Dat fiind că am căutat ceva, când golesc bara de căutare, văd din nou toate anunțurile.
- [ ] Când apăs inima goală de pe un card, inima devine plină și roșie, iar anunțul
      apare pe `#/favorite`; când o apăs din nou, inima devine goală și anunțul dispare
      de pe `#/favorite`.
- [ ] Apăsarea pe inimă nu deschide anunțul: rămân pe `#/home`.
- [ ] Dat fiind că am pus anunțuri la favorite, când reîncarc pagina, inimile lor sunt tot pline.
- [ ] Când apăs pe un card (în afara inimii), ajung pe `#/casa/<id>`, cu id-ul acelui anunț.
- [ ] Când apăs ☰, rămân pe `#/home` și văd „Meniul va fi disponibil în curând.”
- [ ] Când apăs în bara de jos pe AI, Mesaje, Favorite sau Profil, ajung pe `#/ai`,
      `#/mesaje`, `#/favorite`, respectiv `#/profil`.
- [ ] La 375 px lista ocupă lățimea ecranului, fără derulare pe orizontală, iar bara de
      jos rămâne lipită de marginea de jos când derulez lista; la 1280 px lista este
      centrată, nu întinsă pe tot ecranul.

## Gata când

- [ ] fiecare linie din Comportament a fost verificată în browser, la 375 px și la 1280 px
- [ ] `docker compose exec app yarn build` trece și bin/check este verde
