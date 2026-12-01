# Reguli stricte

Ce nu trebuie făcut niciodată în acest proiect și de ce. Agentul citește asta înainte
de a modifica orice fișier.

O regulă ajunge aici după o greșeală reală, nu ca să prevină una imaginată.
Fiecare regulă are un motiv; o regulă fără motiv ajunge să fie ignorată sau aplicată greșit.

## Reguli

1. Nu edita niciodată docs/ai-log.md.
   De ce: este relatarea proprie a omului despre cum a fost folosit AI-ul. Dacă agentul îl scrie,
   încetează să mai fie asta.

2. Nu modifica niciodată un test și nu sări niciodată peste el ca să treacă.
   De ce: un rezultat verde trebuie să însemne că comportamentul funcționează, nu că verificarea a fost
   eliminată. Dacă un test este greșit, spune asta și oprește-te.

3. Nu adăuga niciodată o dependență fără să întrebi mai întâi.
   De ce: fiecare dependență este o decizie pentru care răspunde omul.

4. Nu pune niciodată secrete (parole, chei API, tokenuri) în repository sau într-un prompt.
   De ce: ce a intrat într-un commit sau a fost trimis nu mai poate fi retras.

TODO: adaugă-ți mai jos propriile reguli, fiecare cu incidentul care a dus la ea.

## Formatul regulii

```
N. Nu <acțiunea> niciodată.
   De ce: <motivul>.
   Incident: AAAA-LL-ZZ, <ce a mers prost>.
```
