# Jurnal AI

Propria ta relatare despre cum a fost folosit AI-ul în acest proiect. O scrii tu, nu
agentul (vezi docs/hard-rules.md). Adaugă o intrare după fiecare sarcină la care ai lucrat
cu un agent, cât timp îți amintești încă ce s-a întâmplat.

Fiecare intrare răspunde la patru întrebări. A treia, ce a fost verificat, are două
linii: ce ai verificat tu însuți și ce au verificat testele.

- Generat de AI: ce a produs agentul, pe funcționalități, ce ai cerut și
  ce furnizor ai folosit.
- Scris de mine: ce ai scris sau rescris de mână și de ce.
- Verificat de mine: ce ai verificat tu însuți (ai citit diff-ul, ai rulat aplicația, ai încercat
  fiecare comportament) și ce ai găsit greșit.
- Verificat prin teste: ce teste au rulat, cine le-a scris și rezultatul. Un test
  pe care agentul l-a scris și l-a rulat nu este o verificare făcută de tine: păstrează-l pe această linie.
- Decis: alegerile pe care le-ai făcut, cu motivul, și propunerile agentului
  pe care le-ai refuzat.

Intrările vagi nu contează. „Am folosit AI și am verificat totul” nu răspunde la niciuna dintre
cele patru întrebări.

## Formatul intrării

```
## AAAA-LL-ZZ: funcționalitate sau sarcină
- Generat de AI: ...
- Scris de mine: ...
- Verificat de mine: ...
- Verificat prin teste: ...
- Decis: ...
```

## Exemplu (șterge-l când adaugi prima intrare)

## 2026-10-09: Pagina de autentificare
- Generat de AI: pagina de autentificare și testele ei de browser, cu Copilot, pornind de la
  docs/specs/login.md.
- Scris de mine: mesajele de eroare; un utilizator nu le-ar fi înțeles pe cele ale agentului.
- Verificat de mine: am rulat aplicația și am citit diff-ul. Cu un câmp gol,
  butonul „Conectare” rămânea activ; am cerut o corectură și am verificat din nou.
- Verificat prin teste: testele Playwright ale agentului, câte unul pentru fiecare linie de comportament:
  3 au trecut.
- Decis: am refuzat linkul „Ai uitat parola” propus de agent; specificația
  îl lasă deoparte deocamdată.

## Intrări

TODO: prima ta intrare.
