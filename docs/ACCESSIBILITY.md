# Accessibility

This document covers **Task 8.2**: what was done to make the portfolio accessible, how it was checked and the results. The target is **WCAG 2.2 level AA**.

## Summary

| Check                                                            | Tool                                              | Result                                                           |
| ---------------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------- |
| Automated audit, every page                                      | axe DevTools                                      | **0 issues** (after fixing the logo link, see below)             |
| Automated audit, Home, Projects and Contact (mobile and desktop) | Lighthouse 13.6.0                                 | **Accessibility 100** on all six                                 |
| Every component in every state                                   | Storybook a11y addon (axe)                        | **48 / 48 stories pass**, and a violation fails the test         |
| Colour contrast, both themes                                     | Contrast ratios calculated from the design tokens | All text passes AA; see the table below                          |
| Keyboard-only use                                                | Manual testing                                    | Every page usable with Tab, Shift + Tab, Enter, Space and Escape |
| Small screens and zoom                                           | Chrome device toolbar, 320 px to desktop          | No sideways scrolling, nothing cut off                           |
| Reduced motion                                                   | DevTools "Emulate prefers-reduced-motion"         | Animations stop or are replaced with simple fades                |
| Keyboard and focus behaviour                                     | Vitest + Testing Library                          | Covered by automated tests (see [`TESTING.md`](TESTING.md))      |

The Lighthouse reports are saved in [`docs/audits/`](audits/), and the debugging steps for the accessibility fixes are in [`DEBUGGING.md`](DEBUGGING.md).

---

## What was done

### Structure and semantics

- **`<html lang="en">`**, so screen readers use the right pronunciation.
- **Landmarks:** `<header>`, a `<nav aria-label="Main">`, one `<main id="main">` and a `<footer>` on every page, so screen reader users can jump between areas.
- **One `<h1>` per page** and headings in order with no skipped levels. Cards take a `headingLevel` prop so they use `h2` or `h3` depending on the page they're on.
- **A unique page title** for each page (e.g. "About · Kieron Grixti"), using React 19's `<title>` support, so the browser tab and screen readers announce which page is open.
- **Real elements for real jobs:** buttons are `<button>`, links are `<a>`, and the filter chips are buttons with `aria-pressed`, so they work with the keyboard and announce their state without extra code.

### Keyboard access and focus

- **"Skip to content" link:** the first thing Tab reaches. It appears when focused and moves focus straight to the main content, past the navigation.
- **Focus moves to the new page:** after navigating, focus moves to `<main>` (`useFocusMainOnRouteChange`). Without this, focus would stay on the clicked link, so keyboard users would have to Tab through the navigation again, and screen readers wouldn't announce that the page changed.
- **Phone menu:**
    - Opening it moves focus into it, and **Tab is trapped** inside while it's open, so focus can't get lost behind it.
    - **Escape** or the close button closes it and **returns focus to the menu button**.
    - The menu button announces its state with `aria-expanded`, and the current page's link has `aria-current="page"`.
- **Visible focus ring** on everything that can be focused, using `:focus-visible`, so it shows for keyboard users without appearing on every mouse click. Its contrast is at least 3:1 in both themes (see the table).
- **Logical tab order** that follows the visual order. No positive `tabindex` values are used.

### Forms

- Every contact form field has a **visible `<label>`** linked to it. The project search box has a label too ("Search projects"), hidden visually but read by screen readers, next to a search icon.
- Errors appear **under the field**, are linked to it with `aria-describedby` and mark it `aria-invalid`, so screen readers read the error when the field is focused.
- Submitting with errors **moves focus to the first invalid field**.
- Errors are **text, not just colour**: each one says what's wrong and how to fix it.
- The **success and failure messages** use `role="status"` and `role="alert"`, so screen readers announce them without the user having to find them.
- If sending fails, **nothing the visitor typed is lost**.
- Fields are at least **48 px tall**, an easy target on touch screens.
- The spam **honeypot** field is hidden from screen readers and the Tab key as well as visually, so it never confuses a real user.

### Announcing changes

Content that changes without a page load is announced with **live regions**:

- The project count ("Showing 2 projects") updates as you filter and search (`role="status"`).
- The page loader is a `role="status"` region with a label, so screen readers know content is loading.
- Load errors (for example "Couldn't load projects") use `role="alert"`.

### Images and icons

- Each project's main screenshot has **descriptive `alt` text** ("Screenshot of Hot Wheels Store").
- Screenshots on the project cards use **`alt=""`** on purpose: the card's title already says what it is, so describing the image again would just repeat it for screen reader users.
- **Decorative icons** (24 of them) and the "KG" logo mark use `aria-hidden="true"`.
- **Icon-only buttons** (the theme toggle and the menu button) have an accessible name that says what they do, e.g. "Switch to dark mode".

### Motion

- With **`prefers-reduced-motion: reduce`**, every animation is turned off or replaced with a simple fade (in 10 CSS files): the skills marquee stops scrolling, the hero animation stays still, and hover effects such as the arrow nudge on buttons and cards are removed.
- Hover effects only apply on devices that can actually hover (`@media (hover: hover)`), so they don't get stuck on touch screens.

### Responsive layout and zoom

- The layout works from **320 px** (the WCAG 1.4.10 "Reflow" width) to large desktops with **no sideways scrolling**. At the narrowest sizes the logo's text is hidden visually (but kept for screen readers) so the header fits.
- Sizes use `rem`, so the site respects the browser's text size setting and zooms cleanly to 200%.

### Light and dark themes

- The theme follows the visitor's **system setting** on the first visit, and the toggle remembers their choice.
- **Both themes were checked for contrast**, not just the default one.

---

## Colour contrast

Contrast ratios were calculated for every text and interface colour against every background it appears on, in both themes. WCAG AA needs **4.5:1** for normal text, **3:1** for large text and **3:1** for interface parts like focus rings.

| Element                                                   | Light theme           | Dark theme            | Needed    | Result     |
| --------------------------------------------------------- | --------------------- | --------------------- | --------- | ---------- |
| Main text on page / alt section / card                    | 18.97 / 17.22 / 19.80 | 18.03 / 16.88 / 16.58 | 4.5       | Pass (AAA) |
| Muted text on page / alt section / card                   | 7.49 / 6.80 / 7.81    | 7.80 / 7.30 / 7.17    | 4.5       | Pass (AAA) |
| Accent ("ink") text on page / alt section / card          | 4.96 / 4.50 / 5.18    | 5.53 / 5.17 / 5.08    | 4.5       | Pass       |
| Primary button text                                       | 5.18                  | 5.53                  | 4.5       | Pass       |
| Error text on a card                                      | 6.47                  | 6.54                  | 4.5       | Pass       |
| Success / error banner text (same colours in both themes) | 8.30 / 8.20           | 8.30 / 8.20           | 4.5       | Pass (AAA) |
| Focus ring on page / alt section / card                   | 3.41 / 3.10 / 3.56    | 5.53 / 5.17 / 5.08    | 3         | Pass       |
| Placeholder in the project search box (lowest measured)   | 4.41                  |                       | See below | Accepted   |
| Form field borders                                        | 1.26                  | 1.21                  | See below | Accepted   |

### Two decisions explained

**Form field borders (1.26:1 and 1.21:1).** WCAG 1.4.11 asks for 3:1 only for the visual information **needed to identify** a component. Here, the borders are decorative: each field is already identified by its **visible label**, a **filled background** that stands out from the card and its position in the form. The faint border was kept on purpose for a cleaner look, and axe and Lighthouse do not report it.

**Placeholder text (4.41:1).** The only placeholder on the site is "Search name or tech" in the project search box. The box is identified by its search icon and its label ("Search projects", read by screen readers), so the placeholder is only a hint about what can be searched, and it disappears as soon as the visitor starts typing. The ratio is just under 4.5:1 and was accepted for this reason; making it darker would make it look like text that was already typed in. The contact form uses visible labels and no placeholders.

---

## Issues found and fixed

| Issue                                                                                         | Found with                                  | Fix                                                                                                     |
| --------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Logo link: its `aria-label` didn't match the visible text (WCAG 2.5.3 Label in Name)          | axe, on every page                          | Removed the `aria-label`, so the name comes from the visible text ("Kieron Grixti front-end developer") |
| Header wider than the screen at 320 px (WCAG 1.4.10 Reflow)                                   | Device toolbar + Console                    | Logo text hidden visually below 360 px, smaller gap in the navigation                                   |
| Focus could leave the open phone menu                                                         | Manual keyboard testing                     | Focus trap in the menu, covered by a test                                                               |
| The arrow on buttons still moved with reduced motion on                                       | Manual testing with emulated reduced motion | Arrow movement turned off in the reduced-motion styles                                                  |
| `robots.txt` reported invalid by Lighthouse (SEO, not accessibility, found in the same audit) | Lighthouse                                  | Added a real `public/robots.txt`                                                                        |

## Limitations

- Testing was done with automated tools, keyboard-only use and browser emulation. The site has **not been tested with real users** who rely on assistive technology, which would be the next step.
- The project write-ups are written in plain language, but they haven't been checked against a formal readability measure.
