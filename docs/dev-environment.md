# Mediul de dezvoltare

Cum se pornește proiectul. Aceasta este pagina pe care agentul trebuie să o găsească atunci
când este întrebat „cum pornesc proiectul?”.

Node și Yarn rulează doar în containerul Docker, niciodată direct pe Windows.
Git rulează pe calculatorul tău, nu în container.

## Cerințe

- Docker Desktop, cu WSL 2 pe Windows (docs.docker.com/get-docker).
  Verificare: `docker run hello-world` afișează „Hello from Docker!”.
- Git.
- Node.js nu trebuie instalat pe calculator: containerul are Node 24.22.1,
  iar Corepack aduce Yarn 4.18.1, versiunea fixată în package.json.

## Pornire

Pe calculatorul tău, în folderul proiectului:

```
docker compose up -d
docker compose exec app sh
```

În container (`/app $`):

```
yarn install
yarn dev
```

`yarn install` e necesar prima dată și după fiecare `git pull` care schimbă
package.json sau yarn.lock. Prima comandă `yarn` cere ca Corepack să descarce
Yarn 4.18.1: răspunzi `Y`.

Deschizi http://localhost:5173/. Ecranele au adresele lor, de exemplu
http://localhost:5173/#/home (vezi src/router.js).

## Alte comenzi (în container)

| Comanda | Ce face |
| --- | --- |
| `yarn add <pachet>` | adaugă o dependență (întreabă întâi: docs/hard-rules.md) |
| `yarn add -D <pachet>` | adaugă o unealtă de dezvoltare |
| `yarn build` | construiește versiunea de publicat, în dist/ |
| `yarn preview` | servește dist/ la http://localhost:5173/, ca să verifici build-ul |

De pe calculatorul tău, fără să deschizi un terminal în container:
`docker compose exec app yarn <comanda>`.

## Oprire

```
exit                   ieși din terminalul containerului (Ctrl+C oprește întâi yarn dev)
docker compose down    oprește și șterge containerul
```

`docker compose stop` oprește containerul fără să-l șteargă. După o modificare în
.docker/Dockerfile, reconstruiești imaginea cu `docker compose build`.

## Probleme frecvente

- localhost:5173 nu răspunde, deși `docker compose ps` arată containerul pornit:
  `yarn dev` nu rulează. Deschide un terminal în container și pornește-l.
