# Workflow

How a change goes from an idea to the main branch. Read this before opening a
pull request or making a release.

## For each task

1. Write or update the spec in docs/specs/, starting from docs/specs/TEMPLATE.md.
2. Ask the agent for a plan first, then the code.
3. Read the diff, run the project, run bin/check (docs/testing.md).
4. Write what happened in docs/ai-log.md.
5. Commit and push.

## Releases

Publishing is automatic: every push to main runs the workflow in
.github/workflows/, which publishes dist/ on GitHub Pages.

- One-time setup on GitHub: Settings > Pages > Source: GitHub Actions.
- Address: https://bogdanroman-droid.github.io/VeriHome/
- After a push: on GitHub, the Actions tab shows the run; when it is green,
  open the address at 1280 px and at 375 px.
- vite.config.js keeps `base: ""`, so the built files load from the /VeriHome/ folder.

The workflow does not build the app yet: see docs/state.md.
