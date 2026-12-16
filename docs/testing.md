# Testing

How to check that something works. Read this before saying it works.

## The quick check

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd or PowerShell)
```

bin/check checks the agent setup: AGENTS.md has no placeholder left and stays short,
every document in docs/ has its line in AGENTS.md and every line points to a file
that exists, CLAUDE.md and .github/copilot-instructions.md point to AGENTS.md
instead of copying it.

## Rules

- "Done" only after bin/check is green, `yarn build` passes and the behavior was
  tried by hand in the browser.
- A failing test is reported, never removed or rewritten to pass.

## The project's tests

There are no automated tests yet. Before saying a change works:

1. Build in the container; it must end with "built in ...", without errors:
   ```
   docker compose exec app yarn build
   ```
2. With `yarn dev` running, open the screen at http://localhost:5173/#/<route>.
3. Try every Behavior line of the screen's spec in docs/specs/.
4. Check the layout at 375 px and at 1280 px: F12, then Ctrl+Shift+M
   (device toolbar), and set the width.
5. Watch the browser console (F12 > Console): no red errors.

Browser tests (Playwright) are planned; where they run is still an open question
(docs/state.md).
