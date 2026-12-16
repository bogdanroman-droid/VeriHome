# Login

Status: aprobata · Responsabil: Bogdan

Ecranul 1 din docs/mockups/. Ruta: `#/` (LoginView).

## Scop

Primul ecran din VeriHome: cineva se conectează cu un nume de utilizator sau cu un email
și o parolă, apoi ajunge pe ecranul Home. Încă nu există server, deci login-ul este
simulat, cu un singur cont de test.

## În afara scopului

- Un login real: fără server, fără bază de date, fără token. Contul de test stă în cod.
- Crearea unui cont (înregistrare) și mai mult de un cont.
- Rămânerea conectat după reîncărcarea paginii, și deconectarea.
- Guard-uri pe rute: celelalte ecrane rămân accesibile după adresa lor (guard-urile vin la Status 2).
- Conectarea reală cu Google, Facebook sau Gmail, și resetarea reală a parolei.
- Mesaje de eroare separate pentru fiecare câmp: există un singur mesaj
- „Ține-mă minte”, captcha, limită de încercări.

## Comportament

Contul de test: utilizatorul `Bogdan` sau emailul `romanbogdan475@gmail.com`, parola `parola123`.
Textul de pe ecran este în română; etichetele din machetă sunt traduse.

- [x] Dat fiind că deschid `#/`, văd titlul „VeriHome”, câmpul „Utilizator sau email”,
      câmpul „Parolă” cu o iconiță ochi, linkul „Ai uitat parola?”, butonul
      „Login” și, sub „Intră cu:”, butoanele Google, Facebook și Gmail.
- [x] Dat fiind că am scris o parolă, când apăs pe ochi, văd parola ca text și
      iconița devine un ochi tăiat; când apăs din nou, parola este ascunsă.  
- [x] Dat fiind că am scris `Bogdan` și `parola123`, când apăs „Login”, ajung pe `#/home`.
- [ ] Dat fiind că am scris `romanbogdan475@gmail.com` și `parola123`, când apăs „Login”, ajung pe `#/home`. 
- [ ] Dat fiind că am scris greșit utilizatorul, emailul sau parola, ori am lăsat un câmp gol,
      când apăs „Login”, rămân pe ecranul de login și văd cu roșu
      „Email sau parolă greșită”.
- [ ] Dat fiind că am văzut eroarea, când mă conectez cu contul corect, ajung pe `#/home`.
- [ ] Dat fiind că sunt în câmpul de parolă, când apăs Enter, se întâmplă același lucru
      ca la apăsarea pe „Login”.
- [x] Când apăs Google, Facebook sau Gmail, rămân pe ecranul de login și văd
      „Autentificarea cu <nume> va fi disponibilă în curând.”
- [x] Când apăs „Ai uitat parola?”, rămân pe ecranul de login și văd
      „Resetarea parolei va fi disponibilă în curând.”
- [x] La 375 px formularul ocupă lățimea ecranului, fără derulare pe orizontală;
      la 1280 px este un card centrat, nu întins pe tot ecranul.

## Gata când

- [ ] fiecare linie din Comportament a fost verificată în browser, la 375 px și la 1280 px
- [ ] `docker compose exec app yarn build` trece și bin/check este verde
