# Decizii

De ce lucrurile sunt așa cum sunt. Citește asta înainte de a redeschide o decizie.
Cele mai noi primele. Câte o intrare pentru fiecare decizie; nu rescrie intrările vechi, adaugă una nouă
care le înlocuiește.

## Formatul intrării

```
## AAAA-LL-ZZ: titlu scurt
Decizie: ce s-a decis, într-o singură propoziție.
De ce: motivul și ce costă.
Respinse: alternativele luate în calcul și de ce au pierdut.
```

## Intrări

## 2026-12-17: Favoritele în localStorage, fără Pinia
Decizie: favoritele sunt o listă de id-uri în localStorage, citită și scrisă de Home și de Favorite prin src/data/favorites.js.
De ce: rămân după reîncărcarea paginii, fără o bibliotecă nouă; se vede un singur ecran o dată, deci ajunge ca fiecare să le citească la deschidere. Costă: un al doilea tab deschis nu vede schimbările până la reîncărcare.
Respinse: Pinia acum (planificată la Status 2); favorite doar în memorie (se pierd la refresh); câte o copie a anunțurilor în fiecare ecran (două liste de ținut la fel).

## 2026-12-15: Vue Router cu hash history
Decizie: rutele arata ca /#/home, cu createWebHashHistory.
De ce: GitHub Pages nu stie rutlele aplicatiei; la refresh pe /home ar da eroare.
Respinse: createWebHistory, care cere un server configurat

## 2026-12-15: Node si Yarn in Docker
Decizie:proiectul ruleaza in container, folosind comenzile aferente
De ce: aceeasi versiune pe orice calculator
Respins: Node instalat pe sistemul meu de operare
