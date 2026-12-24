# Kieron Grixti — Portfolio

Personal portfolio built for **ITMSD-606-2311 Advanced Front-End Development** (Home-Based Assessment).
A React + TypeScript single-page app using Redux Toolkit, React Router and Storybook.

- **Live site:** https://portfolio-indol-five-69.vercel.app
- **Storybook:** _coming soon_

## Tech stack and versions

| Tool                            | Version |
| ------------------------------- | ------- |
| React / React DOM               | 19.3.1  |
| TypeScript                      | 6.0.3   |
| Vite (build tool)               | 8.4.4   |
| @vitejs/plugin-react            | 6.3.1   |
| Redux Toolkit                   | 2.16.0  |
| React Router (react-router-dom) | 7.18.8  |
| Storybook                       | 11.0.7  |
| Vitest                          | 5.1.2   |

Styling uses **CSS Modules** with **MUI icons** (imported per icon to keep the bundle small).

## React Compiler: disabled

React Compiler is **not enabled** in any build used for assessment (baseline or optimised), so the
Task 7 performance comparisons measure only manual changes.

- `babel-plugin-react-compiler` is **not installed** (see `package.json`).
- No compiler preset is passed to the React plugin in `vite.config.ts`:

```ts
// vite.config.ts
export default defineConfig({
    plugins: [react()], // no reactCompilerPreset / babel plugin
    // ...
});
```

**Note on the starter template:** the brief's `react-ts-swc` template is no longer offered by
`create-vite` 9, so the project was created with the plain **TypeScript** template (not the
"TypeScript + React Compiler" option). On Vite 8, `@vitejs/plugin-react` v6 compiles with Oxc
instead of Babel, giving SWC-like speed without the compiler.

## Getting started

```bash
npm install
npm run dev          # start the dev server
npm run build        # type-check and build for production
npm run preview      # preview the production build
npm run lint         # ESLint
npm run format       # Prettier
npm run storybook    # open Storybook on port 6006
```

## Project structure

Feature-based organisation: each feature keeps its slice, components and pages together.

```
src/
├── app/          store, typed hooks, router, App
├── features/     theme, projects, contact, home, about
├── components/   shared UI (Navbar, Button, ErrorBoundary…)
├── api/          fake server and fetch helpers
├── hooks/        custom hooks
├── utils/        helpers
├── types/        shared TypeScript types
├── styles/       global styles and design tokens
└── test/         test setup and helpers
```

## Deployment

Hosted on **Vercel**, deployed automatically on every push to `main`. `vercel.json` rewrites all
routes to `index.html` so client-side routes like `/projects/:projectId` work on refresh.
