# State

The agent reads this file first, in every session. Keep it short and current:
it replaces the question "what were we doing?" at the start of every conversation.

Update it at the end of a working session. Delete what is done.

## In progress

- Status 1: at least 3 screens from the mockups in Vue (Login, Home, Favorites
  proposed), each with its spec in docs/specs/ and its route.
- At least 5 components in src/components/, with props and emits; the folder is empty.
- Deployment: .github/workflows/static.yml uploads dist/ but never runs
  `yarn build`, and dist/ is in .gitignore, so GitHub Pages gets nothing.
- Skills: .agents/skills/ holds the course's example skills unchanged; a skill of
  this project's own is missing, and AGENTS.md has no line for .agents/skills/.
- Bootstrap Icons is installed but not imported in src/main.js yet.
- README.md is still the template's text; it needs the live address.

## Open questions

- Where do browser tests (Playwright) run? The container is Alpine, where Playwright
  is hard to install. The owner decides; record it in docs/decisions.md.
- Which map library and data for Map Explorer and the zone scan (for example Leaflet
  with OpenStreetMap)? The owner decides before the spec of those screens.

## Rejected proposals

Things the agent proposed and you refused. Written here, the same proposal does not
come back in the next session.

- TODO: YYYY-MM-DD: the proposal and why it was refused.
