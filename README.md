# VeriHome

Aplicație web, gândită întâi pentru telefon, pentru cei care caută o casă sau un apartament:
anunțuri, hartă, filtre, comparație, scanarea zonei și un asistent AI.
Proiect individual la cursul „Tehnologii și aplicații web”, Universitatea Emanuel din Oradea.

**Aplicația live:** https://bogdanroman-droid.github.io/VeriHome/

## Ce funcționează acum

| Ecran | Adresa | Ce face |
| --- | --- | --- |
| Login | `#/` | login simulat, cu un cont de test; parola se arată și se ascunde |
| Home | `#/home` | lista de anunțuri, căutare după tip, titlu sau oraș, inimă pentru favorite |
| Favorite | `#/favorite` | favoritele salvate în browser, bifare pentru comparație, căutări salvate |

Contul de test: utilizatorul `Bogdan`, parola `parola123`. Nu există încă server: login-ul,
anunțurile și căutările salvate sunt date de test din cod.

Celelalte ecrane din machete (Mesaje, Profil, Comparație, Detalii casă, Scanare zonă, Filtre,
Hartă, VeriHome AI) au deja ruta lor și urmează să fie construite.

## Tehnologii

Vue 3 (Composition API, `<script setup>`), Vue Router (hash history), Tailwind CSS 4,
Bootstrap Icons, Vite, Docker cu Node 24 și Yarn 4. Publicarea pe GitHub Pages se face
automat, prin GitHub Actions, la fiecare push pe main.

## Cum pornești proiectul

Ai nevoie de Docker Desktop și Git; Node nu trebuie instalat pe calculator.

```
docker compose up -d
docker compose exec app yarn install
docker compose exec app yarn dev
```

Apoi deschizi http://localhost:5173/. Detalii: [docs/dev-environment.md](docs/dev-environment.md).

## Unde găsești restul

- [docs/mockups/](docs/mockups/): machetele Excalidraw ale celor 11 ecrane
- [docs/specs/](docs/specs/): specificația fiecărui ecran construit
- [docs/decisions.md](docs/decisions.md): deciziile proiectului și de ce au fost luate
- [docs/ai-log.md](docs/ai-log.md): jurnalul folosirii AI-ului
- [AGENTS.md](AGENTS.md): regulile pentru agenții AI care lucrează în acest repository
