## Intrări

## 2026-12-15: Machete excalidraw
- Generat de AI: a generat 9 machete pe exaclidraw, care se gasesc in docs/mockups/.
- Scris de mine: am desenat de mana primele machete doua machete pentru ai face context si pentru a vedea in ce stil vreau ca machetele sa fie factute.
- Verificat de mine: am deschis machetele in excalidraw si m-am uitat peste ele si le-am pastrat pentru ca este ce am vrut eu sa fie, poate pe viitor putand sa mai apara si alte modificari.
- Verificat prin teste: nu au fost nevoie de teste pentru acest lucru
- Decis: am facut acest lucru si am pastrat machetele pentru ca am explicat contextul ai-ului iar el a facut ce am vrut pentru a fi mai eficient si de aceea am pastrat lucrurile

## 2026-12-16: Pagina de login
- Generat de AI: s-a generat pagina de login avand ca exemplu machetele pe care i le-am dat, 
- Scris de mine: am desenat de mana primele machete doua machete pentru ai face context si pentru a vedea in ce stil vreau ca machetele sa fie factute.
- Verificat de mine: am deschis machetele in excalidraw si m-am uitat peste ele si le-am pastrat pentru ca este ce am vrut eu sa fie, poate pe viitor putand sa mai apara si alte modificari.
- Verificat prin teste: nu au fost nevoie de teste pentru acest lucru
- Decis: am facut acest lucru si am pastrat machetele pentru ca am explicat contextul ai-ului iar el a facut ce am vrut pentru a fi mai eficient si de aceea am pastrat lucrurile

## 2026-12-16: Doi ochi la campul pentru parola
- Generat de AI: A gasit cauza pentru care erau doi ochi (ochiul propriu din Edge)
- Scris de mine: Am indetificat problema si am cerut sa se indetifice de unde vine aceasta
- Verificat de mine: am intrat pe pagina de login si am vazut problema ca in momentul in care incepeam sa scriu parola mai aparea un ochi (de ascundere a parolei) 
- Verificat prin teste: yarn build trece iar bin/check este verde
- Decis: pastram doar ochiul nostru nu mai ca sa nu fie dublicat

## Specificatia pentru ecranul de login
- Generat de AI: AI a facut specificatia pentru ecranul de login in docs/specs/login.md 
- Scris de mine: acesta mi-a pus niste intrebari la care am raspuns si astfel am bifat toate lucrurile necesare pe care pagina de login ar fi trebuit sa le contina 
- Verificat de mine: am verificat daca intrebarile si criteriile specificatiei se aliniaza cu ce vreau eu iar acolo unde a fost nevoie am corectat.
- Verificat prin teste: specificatia nu are nevoie de teste
- Decis: login simulat, fara server, google si facebook cand apesi pe ele au mesajul "in curand", pentru ca nu m-am concetrat deocamdata sa fac specializarea aceasta ci m-am concetrat pe alte pagini 

## 2026-12-17: Specificațiile și ecranele Home și Favorite
- Generat de AI: Claude Code (Claude Opus 5.5) a scris specificațiile docs/specs/home.md
  și docs/specs/favorite.md, pornind de la machetele 2 și 10, apoi planul de construire.
  După aprobare a generat: src/data/listings.js (6 anunțuri de test), src/data/favorites.js
  (favoritele în localStorage), 6 poze SVG desenate de el în public/images/, componentele
  BottomNav, SearchBar, ListingCard și TabSwitcher, ecranele HomeView și FavoritesView.
  A actualizat docs/architecture.md, docs/state.md.
- Scris de mine: am răspuns la întrebările dinaintea specificației și dinaintea planului.
  Căutarea am descris-o cu cuvintele mele: caut „casa” dacă vreau o casă, „garaj” dacă
  vreau un garaj, „apartament” dacă vreau un apartament. Am cerut prima data un plan pentru a vedea ce vrea sa creeze inainte de
  ai da voi sa scrie cod
- Verificat de mine: In functie de specificatie am facut mai multe butoane in browser sa vada daca
tot ce s-a urmarit chiar lucreaza corect.
- Verificat prin teste: `docker compose exec app yarn build` trece; bin/check e verde
- Decis:
  - inimă pe cardurile din Home, iar favoritele rămân după refresh (localStorage, fără
    Pinia până la Status 2) [de ce?]
  - căutarea găsește tipul imobilului, dar și titlul și orașul [de ce?]
  - butonul ☰ arată doar „Meniul va fi disponibil în curând.”, nu un meniu cu legături [de ce?]
  - fila „Căutări salvate” arată câteva căutări de test, nu un mesaj gol [de ce?]
  - pozele sunt desene SVG făcute de AI, nu iconițe și nici poze alese de mine [de ce?]
  - am aprobat specificațiile așa cum erau și planul, inclusiv folderul nou src/data/ [de ce?]