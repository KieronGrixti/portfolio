# Debugging

This document covers **Task 6.3**: how the portfolio was debugged with **Chrome DevTools**, **React Developer Tools** and **Redux DevTools**, with a screenshot of each step. The React Profiler is covered separately in [`PERFORMANCE.md`](PERFORMANCE.md), where it was used to measure re-renders.

**Setup:** Chrome 159 on Windows 11, React Developer Tools 8.0.1 and the Redux DevTools extension. The screenshots were taken on the local dev server (`npm run dev`), and all of them are in [`docs/debugging/`](debugging/).

## Summary

| #   | Tool                               | What was checked                                       | Outcome                                                                                                                      |
| --- | ---------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| 1–2 | Console                            | Whether anything still overflowed the screen at 320 px | First query gave a false positive; a better query confirmed no overflow                                                      |
| 3   | Elements → Accessibility           | The logo link's accessible name                        | Name comes from the visible text, as WCAG 2.5.3 requires                                                                     |
| 4   | Network                            | How `projects.json` is loaded                          | One request, cached by the browser (`304`)                                                                                   |
| 5   | Network → request blocking         | What happens when the data fails to load               | A clear error message with a working "Try again" button                                                                      |
| 6   | React DevTools → Components        | `ProjectCard`'s props and where it's rendered          | Props were correct; the source chain led back to `ProjectsPage`                                                              |
| 7   | React DevTools → Highlight updates | What re-renders while typing in the search             | The whole gallery re-rendered, which led to [case study 1](PERFORMANCE.md#case-study-1-rendering-re-renders-while-searching) |
| 8   | Redux DevTools → Diff              | What a theme toggle changes in the store               | Exactly one value changed                                                                                                    |
| 9   | Redux DevTools → State             | The shape of the whole store                           | Three slices, each with the expected fields                                                                                  |
| 10  | Redux DevTools → Time travel       | Whether the UI follows the store                       | Jumping back in time put the page back exactly as it was                                                                     |
| 11  | Redux DevTools → Actions           | The contact form's async thunk failing                 | `pending` → `rejected`, with the error shown to the visitor                                                                  |

---

## Chrome DevTools

### 1–2. Console: checking for horizontal overflow at 320 px

**Problem:** on the narrowest phones (320 px), the page could scroll sideways. This was traced to the header (the logo text and the navigation together were wider than the screen) and fixed by hiding the logo's text visually below 360 px and reducing the navigation's gap. These two screenshots show the check that the fix worked.

**Step 1:** with the device toolbar set to 320 px, this query lists every element whose right edge goes past the edge of the screen:

```js
[...document.querySelectorAll('body *')]
    .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
    .map((el) => [el.tagName, el.className, Math.round(el.getBoundingClientRect().right)]);
```

![Console listing 41 elements past the screen edge, all from the skills marquee](debugging/01-console-overflow-false-positive.png)

It returned **41 elements**, which looked like a serious problem. But the class names (`_track_…`, `_item_…`, `_separator_…`) showed they all belong to the **scrolling skills marquee** on the Home page. The marquee is meant to be wider than the screen: its parent has `overflow: hidden`, so the extra width is clipped and never makes the page scroll. This was a **false positive**: the query measures where elements are, not whether the page actually scrolls.

**Step 2:** a better check compares the page's full width with the screen's width, and runs the query again on the header only, where the original problem was:

```js
console.log(
    'page width:',
    document.documentElement.scrollWidth,
    '| screen width:',
    document.documentElement.clientWidth,
);
[...document.querySelectorAll('header *')].filter(/* same as above */);
```

![Console showing page width 320, screen width 320 and an empty list](debugging/02-console-overflow-refined.png)

The page width equals the screen width (**320 = 320**), so nothing makes the page scroll, and the header returned an **empty list**. The fix works.

**Lesson:** check what the user actually experiences (does the page scroll?) before trusting a measurement that only looks related.

### 3. Elements → Accessibility: the logo link's name

**Problem:** the axe accessibility checker reported a **"Label in Name"** issue (WCAG 2.5.3) on the logo link on every page. The link had an `aria-label` that didn't contain the visible text, so a voice-control user saying "click Kieron Grixti" might not be able to activate it. The fix was to remove the `aria-label`, so the link's name comes from its visible text.

![Elements panel with the logo link selected and the Accessibility pane showing its computed name](debugging/03-elements-accessibility-name.png)

Selecting the link in the **Elements** panel and opening the **Accessibility** pane shows the result:

- **No ARIA attributes**, and `aria-label` is "Not specified".
- The computed **Name is "Kieron Grixti front-end developer"**, which comes from its **Contents**, the visible text.
- The "KG" mark is skipped because it has `aria-hidden="true"`, so screen readers don't read out "K G".

After this, axe reported **0 issues** on every page.

### 4. Network: how the project data loads

![Network panel showing a single projects.json request with status 304 Not Modified](debugging/04-network-projects-304.png)

Filtering the **Network** panel by `projects.json` and reloading the Projects page confirms:

- It's requested **once** per page load, even though several components use the data. The `fetchProjects` thunk's `condition` stops it being fetched twice.
- The status is **`304 Not Modified`**: the browser already had a copy and the server confirmed it hadn't changed, so almost nothing was downloaded (0.1 kB).
- The request URL (`/data/projects.json`) is correct.

### 5. Network → request blocking: testing the error state

To check what a visitor sees when the data can't load, the **Request conditions** panel was used to **block** `*://localhost:5173/data/projects.json`, and the page was reloaded.

![Projects page showing "Couldn't load projects" with a Try again button, next to the Network panel showing projects.json blocked](debugging/05-network-blocked-error-state.png)

- The Network panel shows the request as **blocked**, and its **Initiator** column points to the exact line that made it: `projectsApi.ts:16`.
- The page shows a clear **error message** ("Couldn't load projects.") with the technical reason ("Failed to fetch") and a **Try again** button, instead of a blank page or a crash.
- After unblocking the request, **Try again** loaded the projects without refreshing the page.

The app also has a built-in way to test this without DevTools: adding `?fail=projects` or `?fail=contact` to the URL makes that request fail on purpose (see `src/api/fakeNetwork.ts`).

---

## React Developer Tools

### 6. Components: inspecting a component's props

![React DevTools Components tab with a ProjectCard selected, showing its props and the rendered-by chain](debugging/06-react-devtools-projectcard-props.png)

Selecting a `ProjectCard` in the **Components** tab shows:

- Its **props**: `headingLevel: "h2"`, `layout: "grid"` and the `project` object (here the Hot Wheels store), so it was easy to confirm each card gets the right data and the right heading level for the page.
- **"Rendered by"**, the chain of components that rendered it, with links to the exact lines: `ProjectGrid.tsx:9` (inside an `Array.map`) and `ProjectsPage.tsx:127`. This shows where a wrong prop would have come from.

### 7. Highlight updates: finding wasted re-renders

With **"Highlight updates when components render"** turned on in the React DevTools settings, typing "rea" in the project search:

![Projects page with render outlines around the heading, filters and every project card while typing in the search](debugging/07-react-devtools-highlight-updates.png)

Every outlined component re-rendered on that key press. As expected, the filters re-rendered, but so did the **`SectionHeading`** and **every `ProjectCard`**, even though their props hadn't changed. This screenshot was taken **before** the optimisation and is what led to the rendering case study in [`PERFORMANCE.md`](PERFORMANCE.md#case-study-1-rendering-re-renders-while-searching): after adding `React.memo`, the Profiler confirmed the cards no longer re-render while typing.

---

## Redux DevTools

### 8. Actions and Diff: what an action changes

![Redux DevTools listing actions, with ui/themeToggled selected and the Diff tab showing themeMode changing from light to dark](debugging/08-redux-devtools-actions-diff.png)

The **action list** shows every action dispatched while using the Projects page: `fetchProjects/fulfilled`, a `searchChanged` for each letter typed, `typeFilterChanged` for the filter chips and finally `ui/themeToggled`.

Selecting `ui/themeToggled` and opening the **Diff** tab shows that it changed **only one value**: `ui.themeMode` from `'light'` to `'dark'`. This confirms the reducer does exactly one thing and doesn't touch any other part of the state.

### 9. State: the shape of the whole store

![Redux DevTools State tab showing the ui, projects and contact slices](debugging/09-redux-devtools-state-tree.png)

The **State** tab shows the whole store after those actions:

- **`ui`**: `themeMode: "dark"`, `galleryLayout: "grid"`
- **`projects`**: the loaded `items`, `status: "succeeded"`, `error: null`, `selectedId` and the `filters` (`type: "design"`, `search: "a"`, `sort: "newest"`), which match what's on screen ("Design" selected, "a" in the search, "Showing 1 project")
- **`contact`**: an empty `draft`, `status: "idle"`, `error: null`

This made it easy to check that what the page shows always matches the state, and that each slice only holds its own data.

### 10. Time travel: going back to an earlier state

![Redux DevTools jumped back to an earlier typeFilterChanged action, with the page showing the Web filter, "rea" in the search and light mode](debugging/10-redux-devtools-time-travel.png)

Using **Jump** on an earlier `typeFilterChanged` action (or dragging the slider) moved the app back to that moment. The page updated to match the state at that point: **light mode**, the **Web** filter selected, **"rea"** in the search box and **"Showing 2 projects"**.

This confirms the UI is driven entirely by the Redux state: components don't keep a hidden copy of it that could get out of sync.

### 11. Async thunk: following a failed contact submission

To debug the contact form's error handling, the form was sent with `?fail=contact` in the URL, which makes the request fail on purpose.

![Contact form showing "Your message couldn't be sent", with Redux DevTools showing submitContact pending then rejected](debugging/11-redux-devtools-contact-thunk-rejected.png)

The action list shows the whole story:

1. A `contact/draftFieldChanged` for each key press (the form's draft is kept in Redux, so it survives leaving the page and coming back).
2. **`contact/submitContact/pending`** when the button was pressed.
3. **`contact/submitContact/rejected`** when the request failed.

The **Diff** on the `rejected` action shows `status` changing from `'loading'` to `'failed'`, and `error` from `null` to the error message. On the page, the visitor sees **"Your message couldn't be sent. Nothing you typed was lost."** with the reason and a fallback email address, and the fields still contain what they typed.

---

## What debugging changed

| Issue found                                       | Tool                                        | Fix                                                     |
| ------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------- |
| Header wider than 320 px screens                  | Device toolbar + Console                    | Logo text hidden visually below 360 px, smaller nav gap |
| Logo link's name didn't match its visible text    | axe + Accessibility pane                    | Removed the `aria-label`                                |
| Cards and heading re-rendering on every key press | React DevTools highlight updates + Profiler | `React.memo` on `ProjectCard` and `SectionHeading`      |

The other checks (network caching, the error state, the Redux actions, state and thunk) confirmed that things already worked as designed, which is just as useful to know before submitting.
