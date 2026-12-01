# Șablon de repository pentru agenți AI

Un punct de plecare pentru un repository în care agenții AI de programare (GitHub Copilot, Claude
Code și alții) pot lucra bine: un `AGENTS.md` scurt, un folder `docs/` care
păstrează memoria proiectului, specificații pentru ce se construiește și o singură comandă care
îți spune dacă configurarea este în ordine.

Nu conține cod de aplicație, așa că se potrivește oricărui stack. Folosit la cursul
„Tehnologii și aplicații web” de la Universitatea Emanuel din Oradea.

## Configurează-ți proiectul

1. Apasă **Use this template** → **Create a new repository**.
2. Clonează noul repository și deschide-l în editor.
3. Completează `AGENTS.md`: înlocuiește fiecare `TODO`. Păstrează-l scurt.
4. Creează cele două fișiere-pointer, astfel încât fiecare unealtă să citească aceleași reguli:
   - `CLAUDE.md` cu o singură linie:
     ```
     @AGENTS.md
     ```
   - `.github/copilot-instructions.md` cu:
     ```
     Citește AGENTS.md din rădăcina repository-ului — este punctul de intrare
     pentru agenții AI care lucrează aici.
     ```
   - `GEMINI.md` cu o singură linie:
     ```
     @AGENTS.md
     ```
5. Șterge documentele din `docs/` care nu se aplică proiectului tău, împreună
   cu linia lor din `AGENTS.md`.
6. Rulează verificarea până când este verde:
   ```
   bin/check          macOS, Linux, Git Bash
   bin\check.cmd      Windows (cmd sau PowerShell)
   ```
7. Testează: deschide o sesiune nouă cu agentul și întreabă „cum pornesc proiectul?”.
   Agentul ar trebui să găsească singur `docs/dev-environment.md`.

O copie proaspătă a șablonului este roșie intenționat: pașii 3 și 4 sunt încă de făcut.

## Ce conține

| Fișier | Ce conține | Când îl citește agentul |
| --- | --- | --- |
| `AGENTS.md` | ce este proiectul, ce este nestandard, indexul lui `docs/` | la fiecare cerere |
| `docs/state.md` | lucrul în desfășurare, întrebări deschise, propuneri respinse | primul, în fiecare sesiune |
| `docs/hard-rules.md` | ce nu trebuie făcut niciodată și de ce | înainte de a modifica orice fișier |
| `docs/dev-environment.md` | cum se pornește proiectul | când i se cere să-l ruleze |
| `docs/testing.md` | cum verifici că ceva funcționează | înainte de a spune că funcționează |
| `docs/architecture.md` | cum se leagă părțile principale | înainte de modificări structurale |
| `docs/conventions.md` | stilul codului, branch-uri, mesaje de commit | înainte de a scrie cod |
| `docs/workflow.md` | cum ajunge o modificare în branch-ul principal | înainte de un pull request |
| `docs/decisions.md` | de ce s-au luat deciziile, cu date | înainte de a redeschide o decizie |
| `docs/specs/` | câte o specificație pentru fiecare funcționalitate | înainte de a o construi |
| `docs/ai-log.md` | propria ta relatare despre cum a fost folosit AI-ul | nu este editat niciodată de agent |
| `bin/check` | verificarea rapidă | o rulezi tu; o poate rula și agentul |

## Ce verifică bin/check

- `AGENTS.md` nu mai are niciun `TODO` și are cel mult 40 de linii.
- Fiecare document din `docs/` are linia lui în `AGENTS.md` și fiecare cale `docs/`
  menționată în `AGENTS.md` există. Un document fără linie nu există pentru
  agent.
- `CLAUDE.md` și `.github/copilot-instructions.md` trimit la `AGENTS.md`
  în loc să-l copieze. Copiile ajung să difere între ele; pointerii nu pot.
- Doar ca avertismente: documentele din `docs/` care încă conțin `TODO`.

Când proiectul tău are cod, adaugă lint-ul și testele lui în locul marcat de la
sfârșitul lui `bin/check`.

Pe Windows, `bin\check.cmd` rulează același script prin `sh`-ul care vine
cu Git for Windows, deci Git trebuie să fie instalat.

## Skill-uri

Un skill este o procedură scrisă o singură dată, în repository: un folder în
`.agents/skills/` cu un `SKILL.md` care conține un nume, o descriere și
pașii. Agentul îl încarcă atunci când o cerere se potrivește cu descrierea sau când
tastezi `/<name>`.

- Fă un skill a treia oară când scrii același prompt, nu mai devreme: un skill
  vine după o repetare reală, nu ca să prevină una imaginată.
- Calea: `.agents/skills/<name>/SKILL.md`, exact un nivel în adâncime, iar `name`
  este numele folderului (litere mici, cifre, cratime). Un skill pus în
  locul greșit sau cu numele greșit este ignorat, fără nicio eroare.
- Descrierea decide dacă skill-ul este folosit: ce face,
  „Use when ...” („Folosește când ...”) și ce merge prost fără el.
- Un skill care modifică ceva în afara repository-ului (publicare,
  push) primește `disable-model-invocation: true`: rulează doar la `/<name>`.
- Copilot, Cursor, Codex și Gemini CLI citesc singure `.agents/skills/`.
  Pentru Claude Code, adaugă o linie la „Unde să cauți” din `AGENTS.md`:
  ```
  - .agents/skills/: proceduri, câte un folder fiecare; citește descrierea din partea de sus a fiecărui SKILL.md și urmează-o pe cea care se potrivește sarcinii
  ```
- Testează un skill într-o sesiune nouă, fără să-l numești: ar trebui să pornească atunci când
  cererea se potrivește și să nu intervină atunci când nu se potrivește.

## Reguli practice

- Păstrează `AGENTS.md` mic. Este trimis cu fiecare cerere; tot ce este în `docs/`
  costă doar atunci când este citit.
- Un subiect per document, o linie per document în index.
- O lecție învățată merge în documentul care deține subiectul, nu în
  `AGENTS.md`. Adaugă o regulă după o greșeală reală, nu ca să previi una imaginată.
- Dacă există, `GEMINI.md` trimite la `AGENTS.md` în loc să-l copieze.
- Ce trebuie reținut despre proiect se scrie în repository, nu se
  lasă într-un chat sau în memoria privată a unei unelte.
