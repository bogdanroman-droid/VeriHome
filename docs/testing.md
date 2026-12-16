# Testare

Cum verifici că ceva funcționează. Citește asta înainte de a spune că funcționează.

## Verificarea rapidă

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd sau PowerShell)
```

bin/check verifică configurarea agentului: AGENTS.md nu mai are niciun loc necompletat
și rămâne scurt, fiecare document din docs/ are linia lui în AGENTS.md și fiecare
linie trimite la un fișier care există, CLAUDE.md și .github/copilot-instructions.md
trimit la AGENTS.md în loc să-l copieze.

## Reguli

- „Gata” se spune doar după ce bin/check e verde, `yarn build` trece și comportamentul
  a fost încercat manual în browser.
- Un test care eșuează este raportat, nu eliminat sau rescris ca să treacă.

## Testele proiectului

Încă nu există teste automate. Înainte să spui că o modificare funcționează:

1. Construiește în container; trebuie să se termine cu „built in ...”, fără erori:
   ```
   docker compose exec app yarn build
   ```
2. Cu `yarn dev` pornit, deschide ecranul la http://localhost:5173/#/<ruta>.
3. Încearcă fiecare linie din Comportamentul specificației ecranului, din docs/specs/.
4. Verifică aranjarea la 375 px și la 1280 px: F12, apoi Ctrl+Shift+M
   (bara de dispozitive), și alegi lățimea.
5. Urmărește consola browserului (F12 > Console): fără erori roșii.

Testele de browser (Playwright) sunt planificate; unde rulează e încă o întrebare deschisă
(docs/state.md).
