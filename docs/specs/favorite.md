# Favorite

Status: aprobată · Responsabil: Bogdan

Ecranul 10 din docs/mockups/. Ruta: `#/favorite` (FavoritesView).

## Scop

Locul unde cineva își regăsește anunțurile puse la favorite din Home, le scoate pe cele
care nu-l mai interesează și alege două sau mai multe ca să le compare. A doua filă arată
căutările salvate, deocamdată o listă de test.

## În afara scopului

- Un server sau un cont: favoritele stau doar în localStorage, în acest browser.
- Căutări salvate reale: lista din fila „Căutări salvate” pornește de la o listă de test din
  cod; nu se poate adăuga sau deschide nimic din ea, iar ștergerea nu se păstrează după
  reîncărcarea paginii.
- Confirmarea sau „Anulează” după ștergerea unei căutări salvate.
- Comparația în sine: butonul doar duce la `#/comparatie` cu anunțurile alese; ecranul
  Comparație are specificația lui.
- Căutare, filtre sau sortare în lista de favorite.
- Notițe, etichete sau dosare pentru favorite; partajarea lor.
- Confirmarea („Sigur vrei să scoți?”) și „Anulează” după scoaterea unui favorit.
- O limită a numărului de anunțuri bifate pentru comparație.
- Guard-uri pe rute: `#/favorite` se deschide și fără login (guard-urile vin la Status 2).

## Comportament

Textul de pe ecran este în română; etichetele din machetă sunt traduse.

- [ ] Dat fiind că deschid `#/favorite`, văd titlul „Favorite”, filele „Anunțuri” și
      „Căutări salvate”, cu „Anunțuri” activă (subliniată), iar jos bara cu Acasă, AI,
      Mesaje, Favorite și Profil, cu Favorite evidențiat.
- [ ] Dat fiind că am pus anunțuri la favorite pe `#/home`, pe fila „Anunțuri” văd exact
      acele anunțuri; fiecare card arată poza, titlul, tipul, prețul, orașul, o inimă
      plină roșie și o căsuță de bifat nebifată.
- [ ] Dat fiind că nu am niciun favorit, văd „Nu ai anunțuri favorite. Apasă inima de pe
      un anunț din Home.” în locul listei.
- [ ] Când apăs inima plină de pe un card, anunțul dispare din listă; când mă întorc pe
      `#/home`, inima lui este goală.
- [ ] Dat fiind că am scos un favorit, când reîncarc pagina, el nu reapare.
- [ ] Când apăs pe un card (în afara inimii și a căsuței), ajung pe `#/casa/<id>`, cu
      id-ul acelui anunț.
- [ ] Când apăs căsuța de pe un card, ea se bifează; când o apăs din nou, se debifează.
      Apăsarea pe căsuță nu deschide anunțul.
- [ ] Dat fiind că am bifat mai puțin de două anunțuri, când apăs „Compară selectate”,
      rămân pe `#/favorite` și văd „Selectează cel puțin două anunțuri.”
- [ ] Dat fiind că am bifat două sau mai multe anunțuri, când apăs „Compară selectate”,
      ajung pe `#/comparatie?ids=<id1>,<id2>...`, cu id-urile anunțurilor bifate.
- [ ] Când apăs fila „Căutări salvate”, ea devine activă și văd cel puțin trei căutări de
      test (de exemplu „Apartament 2 camere, Cluj, sub 120.000 €”); butonul „Compară
      selectate” nu se mai vede. Apăsarea pe textul unei căutări nu face nimic.
- [ ] Fiecare căutare salvată are în dreapta un buton X; când îl apăs, căutarea dispare
      din listă, iar celelalte rămân în aceeași ordine.
- [ ] Dat fiind că am șters toate căutările salvate, văd „Nu ai căutări salvate.” în locul
      listei; după reîncărcarea paginii, căutările de test apar din nou.
- [ ] Dat fiind că sunt pe „Căutări salvate”, când apăs „Anunțuri”, văd din nou favoritele.
- [ ] Când apăs în bara de jos pe Acasă, AI, Mesaje sau Profil, ajung pe `#/home`,
      `#/ai`, `#/mesaje`, respectiv `#/profil`.
- [ ] La 375 px lista ocupă lățimea ecranului, fără derulare pe orizontală, iar bara de
      jos rămâne lipită de marginea de jos când derulez; la 1280 px conținutul este
      centrat, nu întins pe tot ecranul.

## Gata când

- [ ] fiecare linie din Comportament a fost verificată în browser, la 375 px și la 1280 px
- [ ] `docker compose exec app yarn build` trece și bin/check este verde
