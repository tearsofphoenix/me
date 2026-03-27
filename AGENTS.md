# Repository Guidelines

## Project Structure & Module Organization
This repository is currently a minimal React prototype built around a single file: `react-app (1).js`. That file contains the full app shell, routes, inline styling, and page sections. There is no committed `src/`, `public/`, or `tests/` directory yet. If you expand the project, move reusable UI into `src/components/`, route views into `src/routes/`, and keep static assets in `public/` or `assets/`.

## Build, Test, and Development Commands
No package manifest, build script, or test runner is committed yet. If your change introduces tooling, include the scripts in the same PR and document them here. The expected baseline is:

- `npm install` — install runtime and development dependencies.
- `npm run dev` — start a local development server.
- `npm run build` — create a production bundle.
- `npm test` — run the automated test suite.

Do not add undocumented commands or one-off local setup steps.

## Coding Style & Naming Conventions
Match the current code style: modern React function components, hooks, inline style objects, single quotes, and semicolons. Use 2-space indentation and PascalCase for component names such as `Header`, `FeaturedSection`, and `HomePage`. Keep shared design tokens centralized in the top-level `styles` object. When restructuring, rename `react-app (1).js` to a stable entry filename such as `src/App.jsx`.

## Testing Guidelines
There is no committed test suite yet, so new features should add one alongside the toolchain they require. Prefer component and route tests with React Testing Library plus a lightweight runner such as Vitest. Name test files `ComponentName.test.jsx` and place them next to the source file or under `tests/`. Cover route rendering, interactive states, and any new stateful behavior.

## Commit & Pull Request Guidelines
The repository has no existing commit history, so start with Conventional Commits such as `feat: add archive filters` or `fix: correct footer layout`. Keep pull requests focused and easy to review. Each PR should include:

- a short summary of the change,
- any new setup or run commands,
- screenshots or GIFs for UI changes,
- linked issues or task references when available.

## External Assets & Content
The current prototype loads Google Fonts and Unsplash images directly from remote URLs. If you replace them, prefer stable, licensed assets and note the source in the PR description.
