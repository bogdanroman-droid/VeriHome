# Testare

Cum verifici că ceva funcționează. Citește asta înainte de a spune că funcționează.

## Verificarea rapidă

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd sau PowerShell)
```

Din start, bin/check verifică configurarea agentului: AGENTS.md nu mai are niciun
TODO și rămâne scurt, fiecare document din docs/ are linia lui în AGENTS.md
și fiecare linie trimite la un fișier care există, CLAUDE.md și
.github/copilot-instructions.md trimit la AGENTS.md în loc să-l copieze.

Când proiectul are cod, adaugă verificările lui proprii (lint, teste) în locul
marcat de la sfârșitul lui bin/check, astfel încât o singură comandă să răspundă în continuare la „este verde?”.

## Reguli

- „Gata” se spune doar după ce bin/check este verde și comportamentul a fost încercat manual.
- Un test care eșuează este raportat, nu eliminat sau rescris ca să treacă.

## Testele proiectului

TODO: cum rulezi toate testele și cum rulezi unul singur.
