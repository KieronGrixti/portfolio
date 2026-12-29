# Performance and security best practices

This document covers **Task 4**: the front-end performance and security practices applied (or considered) in this portfolio, and why. The two measured performance case studies are in [`PERFORMANCE.md`](PERFORMANCE.md); this page doesn't repeat their numbers in detail, it links to them.

## Summary

| Performance                                                        | Security                                      |
| ------------------------------------------------------------------ | --------------------------------------------- |
| 1. Route-level code splitting and lazy loading                     | 1. Input validation and sanitisation          |
| 2. Image optimisation (responsive WebP + lazy loading)             | 2. XSS protection                             |
| 3. Manual memoisation (and how it differs from the React Compiler) | 3. Environment variables for configuration    |
| 4. Bundle size reduction                                           | 4. Safe external links                        |
| 5. Efficient font loading                                          | 5. Spam protection on the contact form        |
| 6. Memoised selectors and no duplicate requests                    | 6. Keeping secrets out of public repositories |

---

## Performance

### 1. Route-level code splitting and lazy loading

**What:** the About, Projects, Project detail and Contact pages are loaded with `React.lazy()` and dynamic `import()` (`src/app/lazyPages.ts`), inside a `<Suspense>` boundary with a loading skeleton (`src/components/Layout/Layout.tsx`). Home stays in the main bundle because it's the landing page.

```ts
export const AboutPage = lazy(() => import('../features/about/AboutPage'));
export const ProjectsPage = lazy(() => import('../features/projects/ProjectsPage'));
export const ProjectDetailPage = lazy(() => import('../features/projects/ProjectDetailPage'));
export const ContactPage = lazy(() => import('../features/contact/ContactPage'));
```

**Why:** a visitor landing on Home doesn't download the code for pages they may never open. Each lazy page became its own small file in the production build:

| Chunk                      | Size   | Gzipped |
| -------------------------- | ------ | ------- |
| Main bundle (`index-*.js`) | 466 KB | 149 KB  |
| About page                 | 5.3 KB | 2.2 KB  |
| Contact page               | 7.6 KB | 3.2 KB  |
| Projects page              | 5.7 KB | 2.2 KB  |
| Project detail page        | 6.3 KB | 2.2 KB  |

Each page's CSS is split the same way, so its styles only load with the page.

**Trade-off:** the first visit to a lazy page has a short extra request, so the `PageLoader` skeleton covers it. An `ErrorBoundary` around the `Suspense` handles the case where a chunk fails to download (e.g. a lost connection).

### 2. Image optimisation

**What:** the project screenshots are served as **WebP** in **three sizes** (480, 960 and 1600 px wide) with `srcset` and `sizes`, so each device downloads only the size it needs. Card images use `loading="lazy"` and `decoding="async"`; the project page's main image uses `fetchPriority="high"`. Every image has fixed `width` and `height` attributes, so the layout doesn't jump while images load.

**Result:** on the Projects page, image bytes dropped from **13,963 kB to 393 kB** (−97%) and LCP from **33.8 s to 3.5 s** on Lighthouse mobile. Full method and evidence: [`PERFORMANCE.md`, case study 2](PERFORMANCE.md#case-study-2-loading-oversized-screenshots).

**Considered:** AVIF (slightly smaller files but slower to encode; not needed after WebP), and preloading the first visible screenshot to reduce LCP further.

### 3. Manual memoisation vs the React Compiler

**What:** `React.memo` on `ProjectCard` and `SectionHeading`, added **only after** the React DevTools Profiler showed them re-rendering on every key press in the project search, even though their props hadn't changed.

**Result:** the total render time for typing "react" dropped from **33.2 ms to 14.1 ms** (−57.5%), and the cards re-rendered per key press went from **6 to 0**. Full method and evidence: [`PERFORMANCE.md`, case study 1](PERFORMANCE.md#case-study-1-rendering-re-renders-while-searching).

**Trade-offs of manual memoisation:**

- `memo` adds a shallow prop comparison on every render, so it only pays off when re-renders are actually wasted and the props stay stable.
- It breaks silently if someone later passes a new object or an inline function as a prop.
- `useCallback` and `useMemo` were **deliberately not added**: the handlers go to a component (`ProjectFilters`) that must re-render anyway, and the expensive derived data already lives in memoised selectors. Adding them would have been memoisation without a measured benefit.

**How the React Compiler differs:** the compiler analyses components at build time and inserts memoisation automatically, roughly like wrapping every component in `memo` and every value and callback in `useMemo` and `useCallback`. It would probably have removed the same wasted renders with no code change, but it was **disabled** for this assessment so each manual change could be measured on its own. Manual memoisation is more work, but every change is deliberate, visible in the code and backed by a measurement.

### 4. Bundle size reduction

**What:**

- **MUI icons are imported one at a time**, e.g. `import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'`, so only the 19 icons actually used are bundled, not the thousands in the package.
- **No MUI components** are used (Button, Card, TextField and so on are custom components), and styling uses **CSS Modules**, which compile to plain CSS with no runtime styling library.
- **Code splitting** (practice 1) keeps page-specific code out of the main bundle.

**Honest limitation:** each MUI icon still depends on MUI's `SvgIcon` component and the Emotion styling library, which account for a noticeable part of the main bundle. A further step would be replacing the icons with plain inline SVG components, removing `@mui/material` and Emotion from the bundle entirely.

### 5. Efficient font loading

**What:** the three fonts (Inter, Space Grotesk and JetBrains Mono) are **self-hosted** through `@fontsource-variable` instead of loaded from Google Fonts:

- **Variable fonts:** one file per font covers every weight, instead of a separate file per weight.
- **WOFF2**, the most compressed font format.
- **Split by character set** (Latin, Latin Extended, Greek, Cyrillic…), and the browser only downloads the sets a page actually uses, so an English page only downloads the Latin files.
- **No third-party request** to another server, which is faster and avoids sharing visitors' IP addresses with Google.

### 6. Memoised selectors and no duplicate requests

**What:**

- Derived data (the filtered and sorted project list, the type counts on the filter chips, a project by its ID) is computed with Redux Toolkit's **`createSelector`**, so it's only recalculated when its inputs change. This is also what lets `React.memo` work on the cards: the selector returns the same project objects each time.
- The `fetchProjects` and `submitContact` thunks have a **`condition`** that cancels the request if one is already running (or the projects are already loaded), so pages that both need project data don't fetch it twice, and a double-click can't send the contact form twice.

---

## Security

### 1. Input validation and sanitisation

**What:** the contact form (`src/features/contact/validation.ts`) checks every field before anything is sent:

- **Required fields** and **minimum lengths** (name at least 2 characters, message at least 20).
- A **valid email format**.
- **Maximum lengths** (name 80, email 254, subject 120, message 2,000 characters), enforced both in the validation and with `maxLength` on the inputs, to stop oversized or junk submissions.
- **Sanitisation:** invisible control characters are stripped, repeated whitespace is collapsed and values are trimmed before sending. Line breaks are kept only in the message.

These rules are covered by unit tests (`validation.test.ts`).

**Why:** client-side validation gives instant, accessible feedback and blocks obviously bad input. It is **not** a substitute for server-side checks: anyone can bypass browser code, so the form service (Formspree) applies its own spam filtering to what it receives.

### 2. XSS protection

**What:**

- **React escapes all text** it renders, so anything typed into the form, or loaded from `projects.json`, is displayed as text and never run as HTML or JavaScript.
- The app **never uses `dangerouslySetInnerHTML`** (or `innerHTML`, or `eval`), the usual ways XSS gets into a React app.
- Project links come from the site's own data file, not from user input, and they open as normal links.

### 3. Environment variables for configuration

**What:** the Formspree endpoint the contact form posts to is read from `import.meta.env.VITE_FORMSPREE_ENDPOINT`:

- Locally it lives in **`.env.local`**, which Git ignores (`*.local` is in `.gitignore`), so it's never committed.
- On the live site it's set in **Vercel's Environment Variables** settings.
- Without it, the form falls back to a demo mode, so the code still runs for anyone who clones the repository.

**Important limitation:** in Vite, any variable starting with `VITE_` is **bundled into the JavaScript the browser downloads**, so it's visible to anyone. That's fine here, because a Formspree endpoint is designed to be public, but **real secrets** (private API keys, database passwords) must never be put in a front-end app at all. They belong on a server.

The same approach was applied to the other showcase projects before publishing them: their Firebase configuration moved into `.env.local` files, with `.env.example` files showing the expected variables.

### 4. Safe external links

**What:** every link that opens in a new tab (live sites, GitHub, LinkedIn, Figma) uses `target="_blank"` with **`rel="noopener noreferrer"`**:

- `noopener` stops the opened page from getting control of the portfolio's tab through `window.opener` (a "tabnabbing" attack).
- `noreferrer` doesn't send the portfolio's URL to the other site.

### 5. Spam protection on the contact form

**What:** the form includes a hidden **honeypot** field. It's hidden from people (visually, from the Tab key and from screen readers), but spam bots that fill in every field will fill it in. If it has a value, the submission is silently ignored. This is covered by a test (`ContactForm.test.tsx`). Formspree adds its own spam filtering on top.

**Why a honeypot rather than a CAPTCHA:** it costs real visitors nothing and doesn't create an accessibility barrier.

### 6. Keeping secrets out of public repositories

**What:** before the showcase projects were published on GitHub, each one was scanned for keys and passwords:

- The IoT project's **Firebase service account key, Google OAuth token, client secret and OpenWeather API key** were added to `.gitignore` and replaced in the repository by `*.example.json` files with placeholder values.
- The **Firebase database rules** of the hosted projects were changed from open "test mode" to rules that only allow what each app needs, such as read-only access for public data and admin-only writes.
- Each repository's history was checked to confirm no secret had ever been committed.

**Why:** anything pushed to a public repository should be treated as public forever, even if it's deleted later. A service account key in particular would have given full admin access to that project's data.
