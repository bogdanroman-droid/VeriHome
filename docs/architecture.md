# Architecture

How the main parts connect. Read this before adding a module or changing how the
parts talk to each other. It describes the shape, not every file.

## Parts

- index.html: an almost empty page with `<div id="app">`; it loads src/main.js.
- src/main.js: creates the Vue app, installs the router and mounts it on #app.
- src/App.vue: the root component; it only shows `<RouterView />`.
- src/router.js: one route per screen in docs/mockups/, with hash history.
- src/views/: one screen per route (LoginView, HomeView, ...), named `<Name>View.vue`.
- src/components/: the blocks that repeat in the mockups (house card, bottom bar,
  search bar, ...), used by the views.
- src/style.css: Tailwind and the project theme (`@theme`, the `brand` color).
- .docker/ and compose.yaml: the development container (Node 24, Yarn 4).
- .github/workflows/: builds and publishes the app on GitHub Pages.

## How they connect

- The browser opens index.html, which loads main.js; main.js mounts App.vue.
- The router reads the address after `#` and puts the matching view in `<RouterView />`.
  A view moves to another screen with `<RouterLink>` or `router.push()`.
- A view passes data down to a component with props; the component reports
  what the user did back up with emits. A component never changes its props.
- Vite builds everything (plugins: vue, tailwindcss) into dist/; the workflow
  publishes dist/ on GitHub Pages at every push to main.

## Data

- No server and no database in semester 1: GitHub Pages serves static files only.
- Test data (houses, messages) lives in the views as arrays of objects inside `ref()`;
  each view owns and changes its own data.
- The login, the AI assistant and the messages are simulated. Nothing secret
  (API keys, passwords) goes into the front end: everything in it is public.
- Planned: Pinia for data shared between screens (favorites, filters, the user) at
  Status 2; a back end with Sequelize and MySQL in semester 2.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
