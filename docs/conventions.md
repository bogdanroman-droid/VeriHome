# Conventions

How code and commits are written here. Read this before writing code or
making a commit.

## Language

Code, comments, commit messages and the files in docs/ are written in English.
The text the user sees in the app is in Romanian.

## Code style

- No formatter or linter yet (ESLint and Prettier come at Status 2).
  .editorconfig sets UTF-8, LF line endings, 2-space indentation.
- Vue 3 with the Composition API and `<script setup>`, in JavaScript (no TypeScript).
  Never the Options API (`export default { data() }`): it is turned off in
  vite.config.js, and a component written that way does not update on screen.
- Reactive data with `ref()`; read and write it as `.value` in the script.
- Double quotes, no semicolons, as in the existing files.
- Styling with Tailwind classes in the template; `<style scoped>` only for what
  Tailwind cannot do. Colors from the theme (`bg-brand`, `text-brand`).
- Icons from Bootstrap Icons: `<i class="bi bi-heart"></i>`.
- Component names have two words, in PascalCase: `HouseCard.vue`, not `Card.vue`.
  Screens end in `View`: `HomeView.vue`.
- Every screen works at 375 px and at 1280 px: mobile first, larger screens
  with the `md:` and `lg:` prefixes.

## Branches

main always builds and is what GitHub Pages shows: every push to main publishes.
Push only after `bin/check` is green and `yarn build` passes.

## Commit messages

One line, in the imperative, under 72 characters, saying what changed:
"Add the login screen", "Fix the deploy workflow". One commit per finished step,
not one at the end of the day.
