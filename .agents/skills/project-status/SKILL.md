---
name: project-status
description: Verifică stadiul proiectului VeriHome față de criteriile următorului
  Status și spune ce mai e de făcut, în ordine. Folosește-l când utilizatorul
  întreabă în ce stadiu e proiectul, ce mai are de făcut sau ce îi lipsește pentru
  Status. Fără el, răspunsul se bazează pe memorie, nu pe ce e de fapt în repo.

---

- [ ] 1. Nu modifica niciun fișier: doar citești și raportezi.
- [ ] 2. Citește starea: docs/state.md, git status, git log.
- [ ] 3. Rulează verificările: bin/check și docker compose exec app yarn build.
- [ ] 4. Numără ce există în repo:
   - ecranele care au specificație și nu mai sunt goale;
   - componentele cu defineProps și defineEmits;
   - intrările din ai-log.md și din decisions.md;
   - dacă workflow-ul face build și dacă README are adresa live.
- [ ] 5. Compară cu criteriile și punctajul de la Status 1, scrise direct în skill.
- [ ] 6. Raportează: un tabel pe criterii, apoi ce urmează, în ordine, cu „doar tu” separat de ce poate face agentul.