# Performance log

Two measured case studies for **Task 7**: one about **rendering** (unnecessary re-renders while searching) and one about **loading** (oversized project screenshots). Both were measured before and after the change, three runs each, with the **React Compiler disabled in both versions**.

| Git tag                                                                           | What it contains                                     |
| --------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [`perf-baseline`](https://github.com/KieronGrixti/portfolio/tree/perf-baseline)   | The code before any optimisation (commit `eb83311`)  |
| [`perf-optimised`](https://github.com/KieronGrixti/portfolio/tree/perf-optimised) | The code after both optimisations (commit `6d5e53f`) |

The two commits between the tags are the optimisations themselves:

| Commit                                                                                                | Case study   |
| ----------------------------------------------------------------------------------------------------- | ------------ |
| `ea68e86` perf: memoise ProjectCard and SectionHeading to skip unnecessary re-renders while searching | 1. Rendering |
| `6d5e53f` perf: serve responsive WebP screenshots with srcset, sizes and lazy loading                 | 2. Loading   |

## Summary

| Case study   | Metric (median of 3 runs)                        | Baseline   | Optimised | Change          |
| ------------ | ------------------------------------------------ | ---------- | --------- | --------------- |
| 1. Rendering | Total render time for typing "react" (5 commits) | 33.2 ms    | 14.1 ms   | **−57.5%**      |
| 1. Rendering | Render time of the first key press               | 9.0 ms     | 2.9 ms    | **−68%**        |
| 1. Rendering | `ProjectCard`s re-rendered per key press         | 6          | 0         | **all skipped** |
| 2. Loading   | Lighthouse Performance score (mobile)            | 75         | 91        | **+16**         |
| 2. Loading   | Largest Contentful Paint (LCP)                   | 33.8 s     | 3.5 s     | **−90%**        |
| 2. Loading   | Total byte weight                                | 13,916 KiB | 492 KiB   | **−96.5%**      |
| 2. Loading   | Image bytes transferred                          | 13,963 kB  | 393 kB    | **−97.2%**      |

## Test setup

Both versions were measured on the same machine, in the same browser, with the same settings.

|                             |                                                      |
| --------------------------- | ---------------------------------------------------- |
| Device                      | HP Victus 15-fa0xxx, Intel Core i7-12700H, 16 GB RAM |
| OS                          | Windows 11 Home 26H2 (build 26300.10253)             |
| Browser                     | Google Chrome 159.0.8154.113 (64-bit)                |
| React Developer Tools       | 8.0.1 (Profiler)                                     |
| Lighthouse                  | 13.6.0 (built into Chrome DevTools)                  |
| React / React DOM           | 19.3.1                                               |
| Vite / @vitejs/plugin-react | 8.4.4 / 6.3.1                                        |
| Redux Toolkit / React Redux | 2.16.0 / 9.3.2                                       |
| React Router                | 7.18.8                                               |
| TypeScript                  | 6.0.3                                                |
| React Compiler              | **Disabled** in both versions (see below)            |
| Strict Mode                 | On in both versions (`src/main.tsx`)                 |

### React Compiler configuration (disabled)

The compiler would memoise components automatically, which would hide the effect of the manual changes, so it is off in both the baseline and the optimised build:

- `babel-plugin-react-compiler` is **not installed** (not in `package.json`).
- The React plugin is used **without** the compiler preset in `vite.config.ts`:

```ts
// React Compiler is intentionally DISABLED for this assessment (Task 7):
// baseline and optimised builds must be compared without automatic memoisation.
export default defineConfig({
    plugins: [react()],
    // ...
});
```

The same file and `package.json` are identical at both tags, so the only differences between the measurements are the two optimisation commits.

---

## Case study 1: Rendering (re-renders while searching)

### Problem

Typing in the **search box** on the Projects page felt like a small interaction, but React DevTools' **"Highlight updates when components render"** showed the whole gallery flashing on every key press: the page heading, the filters, every filter chip and every project card.

![Highlight updates: the whole gallery re-renders on one key press](performance/rendering/baseline-highlight-updates.png)

### Cause

Each key press dispatches `searchChanged`, which updates `filters.search` in the Redux store. `ProjectsPage` (the container) reads the filters, so it **has to** re-render. But by default React then re-renders **every child component** too, even when their props haven't changed:

- all **6 `ProjectCard`s**, plus every `Tag` and `Link` inside them. These were the biggest cost, at 0.6–0.8 ms each.
- the **`SectionHeading`** ("Things I've built"), whose text never changes.

The Profiler's "What caused this update?" showed **ProjectsPage** for every commit.

### Hypothesis

The cards don't need to re-render: `selectFilteredProjects` is a memoised `createSelector`, so each card receives the **same `project` object** from the store every time, and its other props (`layout`, `headingLevel`) are plain strings. If the cards and the heading were memoised, React could skip them, and the render time per key press should drop by roughly the cost of the cards.

### Change (commit `ea68e86`)

`React.memo` on the two components whose props don't change while searching:

```tsx
// src/features/projects/ProjectCard/ProjectCard.tsx
export default memo(ProjectCard);

// src/components/SectionHeading/SectionHeading.tsx
export default memo(SectionHeading);
```

**Why not `useCallback` or `useMemo` as well?**

- **`useCallback`** only helps when the function is passed to a **memoised** child. The handlers in `ProjectsPage` go to `ProjectFilters`, which **must** re-render on every key press anyway, because it displays the search text being typed. Wrapping the handlers would add code and dependency arrays with no measurable benefit.
- **`useMemo`** isn't needed: the expensive derived data (filtering and sorting the list, counting types) already lives in memoised `createSelector` selectors.

### How to reproduce

1. Check out the tag (`perf-baseline` or `perf-optimised`), then `npm install` and `npm run dev`.
2. Open `http://localhost:5173/projects` and let the projects load.
3. React DevTools → **Profiler** → ⚙ → tick **"Record why each component rendered while profiling"**.
4. Reload the page, click into the empty search box, press **Record**, type **`react`** at a normal pace, then press **Stop**.
5. Note each commit's **Render** duration and add them up; in commit 1, open the **Ranked** chart and count the `ProjectCard` entries.
6. Repeat 3 times, reloading between runs.

### Results

Render duration per commit (one commit per letter typed), in milliseconds:

| Run | Version   | c1  | c2   | c3  | c4  | c5  | **Total** | ProjectCards in commit 1 |
| --- | --------- | --- | ---- | --- | --- | --- | --------- | ------------------------ |
| 1   | Baseline  | 9.2 | 9.2  | 4.9 | 4.9 | 5.0 | **33.2**  | 6                        |
| 2   | Baseline  | 8.8 | 8.5  | 4.6 | 5.0 | 4.6 | **31.5**  | 6                        |
| 3   | Baseline  | 9.0 | 10.0 | 4.8 | 5.2 | 4.8 | **33.8**  | 6                        |
| 1   | Optimised | 3.0 | 2.6  | 2.7 | 2.8 | 2.4 | **13.5**  | 0                        |
| 2   | Optimised | 2.9 | 3.0  | 2.9 | 2.7 | 3.0 | **14.5**  | 0                        |
| 3   | Optimised | 2.8 | 3.0  | 2.9 | 2.3 | 3.1 | **14.1**  | 0                        |

| Median                                 | Baseline | Optimised | Change      |
| -------------------------------------- | -------- | --------- | ----------- |
| Total render time (5 key presses)      | 33.2 ms  | 14.1 ms   | **−57.5%**  |
| First key press                        | 9.0 ms   | 2.9 ms    | **−68%**    |
| ProjectCards re-rendered per key press | 6        | 0         | all skipped |
| Commits                                | 5        | 5         | unchanged   |

**Evidence: Profiler, Ranked chart, commit 1**

| Baseline                                                          | Optimised                                                           |
| ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| ![Baseline run 1](performance/rendering/baseline-run1-ranked.png) | ![Optimised run 1](performance/rendering/optimised-run1-ranked.png) |
| ![Baseline run 2](performance/rendering/baseline-run2-ranked.png) | ![Optimised run 2](performance/rendering/optimised-run2-ranked.png) |
| ![Baseline run 3](performance/rendering/baseline-run3-ranked.png) | ![Optimised run 3](performance/rendering/optimised-run3-ranked.png) |

In the baseline, the chart lists `ProjectFilters`, six `ProjectCard`s, `ProjectsPage`, `ProjectGrid`, `SectionHeading`, the `FilterChip`s and every `Tag` and `Link`. After the change, only `ProjectFilters`, `ProjectsPage`, `ProjectGrid` and the `FilterChip`s render: the work that is **genuinely needed** because the search text changed.

### Outcome and evaluation

- **Kept.** The change removes all of the wasted work (the cards, their tags and links, and the heading) and leaves only the necessary updates.
- **Honest scale:** with 6 projects, 33 ms spread over five key presses was already under one frame per key press, so a user would not _notice_ the difference today. The real benefit is that **the cost no longer grows with the number of projects**: with 60 cards, the baseline would re-render all 60 on every key press, while the optimised version re-renders none.
- **Trade-offs:** `memo` adds a shallow prop comparison on every parent render, and it depends on props staying referentially stable. If someone later passed a new object or an inline function to `ProjectCard` (e.g. an `onClick` created inside `ProjectsPage`), the memo would silently stop working. That's when `useCallback` would become justified.
- **Limitations:** measured in development mode (needed for the Profiler's component names), where React is slower than in production, and with Strict Mode on. Both versions were measured the same way, so the comparison is fair, but the absolute times are higher than real users would see. Profiler timings vary by a few tenths of a millisecond between runs, which is why the median of three is reported.

---

## Case study 2: Loading (oversized screenshots)

### Problem

After adding the real project screenshots, the Projects page became very heavy. Lighthouse (mobile) scored it **75**, with a **Largest Contentful Paint of 33.8 seconds**, and flagged **"Avoid enormous network payloads: total size was 13,916 KiB"**.

### Cause

The Network tab showed that **6 image requests made up 13,963 kB of the 14,250 kB** the page downloads (98%). Each screenshot was a **3200 × 2000 PNG** (up to 6 MB), captured at 2× resolution, but the cards only display it around **400 px wide**. Every visitor downloaded 5–8 times more pixels than they could see, in a format that is heavy for screenshots.

### Hypothesis

Serving the images in a modern format, at sizes that match how big they are actually shown, should cut the image bytes by well over 90% and bring LCP down to a few seconds. LCP shouldn't reach zero, because the cards can only start loading their images after the project data arrives.

### Change (commit `6d5e53f`)

1. **WebP instead of PNG**, at quality 80.
2. **Three sizes per screenshot:** 480 px, 960 px and 1600 px wide (`name-480.webp`, `name-960.webp`, `name.webp`). All 18 files together are **591 KB**, compared with **13.6 MB** for the 6 original PNGs.
3. **`srcset` + `sizes`** so the browser chooses the right file for the screen (`src/utils/images.ts`):

```ts
export const getSrcSet = (src: string): string | undefined => {
    if (!src.endsWith('.webp')) return undefined;
    const variants = RESPONSIVE_WIDTHS.map(
        (width) => `${src.replace(/\.webp$/, `-${width}.webp`)} ${width}w`,
    );
    return [...variants, `${src} ${FULL_WIDTH}w`].join(', ');
};

// Matches the grid: 1 column on phones, 2 on tablets, 3 on desktop
export const CARD_IMAGE_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px';
```

4. **Loading priorities:** the cards keep `loading="lazy"` (images further down the page only load when scrolled near) and `decoding="async"`. The project page's main screenshot gets `fetchPriority="high"`, since it's the most important image there. Fixed `width` and `height` attributes keep the layout from shifting while images load (CLS stayed at 0).

### How to reproduce

1. Check out the tag, then `npm install`, `npm run build` and `npm run preview`.
2. Open `http://localhost:4173/projects` in an **incognito** window (no extensions, no cache).
3. DevTools → **Lighthouse**: Mode **Navigation**, Device **Mobile** (Lighthouse's default simulated throttling), Category **Performance** only → **Analyze page load**.
4. Note the score, LCP, and "network payloads" total size. Repeat 3 times.
5. Image bytes: **Network** tab, **Disable cache**, reload, **Img** filter, then read "transferred" in the status bar.

### Results

| Run | Version   | Score | LCP    | FCP   | Total byte weight |
| --- | --------- | ----- | ------ | ----- | ----------------- |
| 1   | Baseline  | 75    | 33.7 s | 0.8 s | 13,916 KiB        |
| 2   | Baseline  | 75    | 33.8 s | 0.8 s | 13,916 KiB        |
| 3   | Baseline  | 75    | 33.8 s | 0.8 s | 13,916 KiB        |
| 1   | Optimised | 91    | 3.5 s  | 0.8 s | 492 KiB           |
| 2   | Optimised | 91    | 3.5 s  | 0.8 s | 492 KiB           |
| 3   | Optimised | 91    | 3.5 s  | 0.8 s | 492 KiB           |

| Median                            | Baseline   | Optimised | Change     |
| --------------------------------- | ---------- | --------- | ---------- |
| Performance score                 | 75         | 91        | **+16**    |
| LCP                               | 33.8 s     | 3.5 s     | **−90%**   |
| Total byte weight                 | 13,916 KiB | 492 KiB   | **−96.5%** |
| Image bytes (Network, 6 requests) | 13,963 kB  | 393 kB    | **−97.2%** |
| FCP                               | 0.8 s      | 0.8 s     | unchanged  |
| "Avoid enormous network payloads" | flagged    | passes    |            |

**Evidence**

| Baseline                                                                       | Optimised                                                                        |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| ![Baseline Lighthouse run 1](performance/loading/baseline-run1-lighthouse.png) | ![Optimised Lighthouse run 1](performance/loading/optimised-run1-lighthouse.png) |
| ![Baseline total size](performance/loading/baseline-total-byte-weight.png)     | ![Optimised total size](performance/loading/optimised-total-byte-weight.png)     |
| ![Baseline image bytes](performance/loading/baseline-image-bytes.png)          | ![Optimised image bytes](performance/loading/optimised-image-bytes.png)          |

All six Lighthouse reports are saved as HTML in [`docs/audits`](audits): `lighthouse-loading-baseline-run1.html` to `run3.html`, and `lighthouse-loading-optimised-run1.html` to `run3.html`.

### Outcome and evaluation

- **Kept.** This was by far the larger win: the page now downloads about **1/28th** of the data, and the main content appears roughly **ten times sooner** on a mobile connection.
- **FCP didn't change** (0.8 s in both). That's expected, because the text and layout were never the problem, only the images.
- **Trade-offs:** each screenshot now exists in three files, so adding a project means generating three sizes (or adding a build step to do it automatically). WebP is supported by all current browsers; AVIF could save a little more but encodes more slowly, and the gain over WebP was not needed here.
- **Limitations:** LCP is still **3.5 s (orange)**. The remaining delay is mostly not image weight: the cards can only load their images after the project data arrives, and the app deliberately simulates a 600 ms network delay for that request (to show the loading skeleton). That part is identical in both versions. Next steps could be preloading the first visible screenshot, or removing the simulated delay in production. Lighthouse runs use simulated throttling on a fast laptop, so real phones may differ, but the before/after difference is large and consistent across all runs.

---

## Manual memoisation vs the React Compiler

The **React Compiler** analyses components at build time and inserts memoisation automatically, roughly as if every component were wrapped in `memo` and every derived value and callback in `useMemo` and `useCallback`. Turning it on would most likely have removed the same wasted card renders without any code change.

It was **disabled** here on purpose, so the effect of each manual change could be measured on its own. Doing it by hand has a cost and a benefit:

- **Cost:** you have to find the problem first (Highlight updates and the Profiler), choose where `memo` actually helps, and keep props stable so it keeps working. It's easy to add memoisation where it does nothing, like `useCallback` on handlers passed to a component that re-renders anyway.
- **Benefit:** every optimisation is deliberate, visible in the code, and backed by a measurement. It also shows _why_ the gallery was re-rendering, which the compiler would have hidden.

The compiler would not have helped with case study 2: image size and format are a loading problem, not a rendering one.
