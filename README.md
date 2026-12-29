# Kieron Grixti — Portfolio

My personal portfolio, built for **ITMSD-606-2311 Advanced Front-End Development** (Home-Based Assessment). It's a React + TypeScript single-page app that uses Redux Toolkit for state, React Router for navigation and Storybook for its component library.

**Live site:** https://portfolio-indol-five-69.vercel.app

## Documentation

| Document                                           | What it covers                                                               | Brief  |
| -------------------------------------------------- | ---------------------------------------------------------------------------- | ------ |
| [`docs/BEST-PRACTICES.md`](docs/BEST-PRACTICES.md) | Performance and security practices, and why they were chosen                 | Task 4 |
| [`docs/TESTING.md`](docs/TESTING.md)               | Unit, component and integration tests, and the role of Storybook             | Task 5 |
| [`docs/DEBUGGING.md`](docs/DEBUGGING.md)           | Debugging with Chrome DevTools, React DevTools and Redux DevTools            | Task 6 |
| [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md)       | Two measured case studies (rendering and loading) with before/after evidence | Task 7 |
| [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md)   | Accessibility work, audits and the colour contrast table                     | Task 8 |

Evidence used by these documents is in [`docs/audits/`](docs/audits/) (Lighthouse reports), [`docs/debugging/`](docs/debugging/) and [`docs/performance/`](docs/performance/) (screenshots).

## Features

- **Five pages:** Home, About, Projects (with a detail page for each project) and Contact, plus a 404 page.
- **Project gallery:** filter by type, search by name or technology, sort, and switch between grid and list layouts.
- **Contact form:** validation with accessible error messages, sends through Formspree, with loading, success and error states.
- **Light and dark themes:** follows the system setting at first, and remembers the visitor's choice.
- **Accessible:** keyboard friendly, 0 axe issues and a Lighthouse accessibility score of 100, and respects reduced motion.
- **Fast:** pages are lazy-loaded and screenshots are served as responsive WebP images.

## Tech stack and versions

| Tool                                  | Version |
| ------------------------------------- | ------- |
| React / React DOM                     | 19.3.1  |
| TypeScript                            | 6.0.3   |
| Vite (build tool)                     | 8.4.4   |
| @vitejs/plugin-react                  | 6.3.1   |
| Redux Toolkit                         | 2.16.0  |
| React Redux                           | 9.3.2   |
| React Router (react-router-dom)       | 7.18.8  |
| MUI icons (@mui/icons-material)       | 9.6.0   |
| Storybook                             | 11.1.0  |
| Vitest                                | 5.1.2   |
| React Testing Library                 | 16.3.3  |
| Playwright (runs the Storybook tests) | 1.66.1  |

## Architecture

### State management (Redux Toolkit)

The store (`src/app/store.ts`) has three slices:

| Slice      | Holds                                                            | Notes                                                     |
| ---------- | ---------------------------------------------------------------- | --------------------------------------------------------- |
| `ui`       | Theme (light or dark) and gallery layout (grid or list)          | Saved to `localStorage` so it's remembered between visits |
| `projects` | The project list, loading status, errors and the current filters | Loaded with the `fetchProjects` async thunk               |
| `contact`  | The contact form's draft, sending status and errors              | Sent with the `submitContact` async thunk                 |

- **Async thunks** (`createAsyncThunk`) handle loading and sending, with `pending`, `fulfilled` and `rejected` states shown in the UI. A `condition` stops duplicate requests.
- **Memoised selectors** (`createSelector`) work out the filtered and sorted project list, so it's only recalculated when its inputs change.
- **Typed hooks** (`useAppDispatch`, `useAppSelector`) in `src/app/hooks.ts`.
- **`setupStore()`** builds the store, so the app, the tests and Storybook all use the same real reducers.

### Routing (React Router)

- `createBrowserRouter` in `src/app/router.tsx`, with a shared layout and a nested `projects` route (the gallery as its index and `:projectId` for the detail page).
- The About, Projects, Project detail and Contact pages are **lazy-loaded** with `React.lazy` and `Suspense`.
- An **error boundary** and a route `errorElement` catch errors, so one broken page doesn't take down the whole site.
- After navigating, focus moves to the main content for keyboard and screen reader users.

### Styling decision: CSS Modules

The site is styled with **CSS Modules** and shared **design tokens** (CSS custom properties in `src/styles/tokens.css`), and uses **MUI only for icons**:

- Styles are scoped to each component, so class names never clash.
- They compile to plain CSS with no styling library running in the browser, which keeps the bundle small.
- Both themes are just a different set of token values, switched with a `data-theme` attribute.
- All components (buttons, cards, form fields) are custom, so the design isn't limited by a component library's look.

## React Compiler: disabled

React Compiler is **not enabled** in any build used for assessment (baseline or optimised), so the Task 7 performance comparisons measure only manual changes.

- `babel-plugin-react-compiler` is **not installed** (see `package.json`).
- No compiler preset is passed to the React plugin in `vite.config.ts`:

```ts
// vite.config.ts
export default defineConfig({
    plugins: [react()], // no reactCompilerPreset / babel plugin
    // ...
});
```

**Note on the starter template:** the brief's `react-ts-swc` template is no longer offered by `create-vite` 9, so the project was created with the plain **TypeScript** template (not the "TypeScript + React Compiler" option). On Vite 8, `@vitejs/plugin-react` v6 compiles with Oxc instead of Babel, giving SWC-like speed without the compiler.

## Getting started

Requires Node.js 20.19+ or 22.12+ (needed by Vite 8).

```bash
npm install
npm run dev              # start the dev server
npm run build            # type-check and build for production
npm run preview          # preview the production build
npm run lint             # ESLint
npm run format           # Prettier
```

### Testing

```bash
npm test                 # unit, component and integration tests (watch mode)
npm run test:run         # run them once
npm run test:coverage    # run them with a coverage report
npm run storybook        # open Storybook on port 6006
npm run test:storybook   # run every story as a test in a headless browser
```

The first time you run the Storybook tests, install the browser with `npx playwright install chromium`.

### Environment variables

The contact form sends messages through [Formspree](https://formspree.io). To use it, create a `.env.local` file in the project root:

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

`.env.local` is ignored by Git. Without it, the form still works in a demo mode that doesn't send anything. On the live site the variable is set in Vercel's settings.

**Testing error states:** add `?fail=projects` or `?fail=contact` to a URL (e.g. `/projects?fail=projects`) to make that request fail on purpose.

## Project structure

Feature-based organisation: each feature keeps its slice, components and pages together.

```
src/
├── app/          store, typed hooks, router, lazy pages
├── features/     theme, projects, contact, home, about, errors
├── components/   shared UI (Navbar, Button, TextField, ErrorBoundary…)
├── api/          fetch helpers and a simulated network for demos
├── hooks/        custom hooks
├── utils/        helpers (localStorage, responsive images)
├── types/        shared TypeScript types
├── styles/       global styles and design tokens
└── test/         test setup and helpers
public/
├── data/         projects.json (the project content)
├── images/       project screenshots (WebP, three sizes each)
└── docs/         downloadable files (IoT report PDF)
docs/             assessment documentation and evidence
.storybook/       Storybook configuration
```

## Deployment

Hosted on **Vercel**, deployed automatically on every push to `main`. `vercel.json` rewrites all routes to `index.html`, so client-side routes like `/projects/:projectId` work when the page is refreshed.

## Git tags

| Tag              | Commit    | Meaning                         |
| ---------------- | --------- | ------------------------------- |
| `perf-baseline`  | `eb83311` | Before the Task 7 optimisations |
| `perf-optimised` | `6d5e53f` | After the Task 7 optimisations  |

Check out a tag with `git checkout perf-baseline` (or `perf-optimised`) to see the code at that point. [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md) explains how to reproduce each measurement.
