# TODO: project name

O aplicație pentru listarea imobiliarelor care să creeze un raport complet despre un anumit imobil, ajutând astfel utilizatorul de ași alege ce i se potrivește

## Non-standard
- Totul rulează în Docker (compose.yaml, node 24); Yarn 4 cu node_modules.
- Node și Yarn există doar în container: `docker compose exec app yarn ...`
- Niciodată să nu setezi Vite, Vue și Tailwind neîntrebat; omul va face asta
## Structure
src/ front end · docs/ project memory · bin/ checks · .docker/ image · tailwindcss/ styles · js/ scripts · tests/ browser tests
## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/dev-environment.md: how to start the project
- docs/testing.md: before you say something works
- docs/architecture.md: before you add a module or change how parts connect
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you open a pull request or release
- docs/decisions.md: before you reopen a decision
- docs/specs/: the spec, before you build anything
- docs/ai-log.md: the human's own AI log; read it, never edit it
