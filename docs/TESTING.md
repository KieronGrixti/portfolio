# Testing

This document covers **Task 5**: how the portfolio is tested, what each kind of test checks, and the role Storybook plays.

## Summary

| Layer                  | Tool                                        | What it checks                                                                    | Count               |
| ---------------------- | ------------------------------------------- | --------------------------------------------------------------------------------- | ------------------- |
| Unit                   | Vitest                                      | Pure logic: the Redux slice, the store setup, form validation                     | 3 files, 17 tests   |
| Component              | Vitest + React Testing Library + user-event | One component rendered in a real DOM, used the way a person would                 | 2 files, 14 tests   |
| Integration            | Vitest + React Testing Library              | A whole page with the real Redux store, thunk and components working together     | 1 file, 6 tests     |
| Visual and interaction | Storybook + Vitest (Playwright, Chromium)   | Every state of each reusable component, with interaction and accessibility checks | 6 files, 48 stories |

**Result:** all **37 unit, component and integration tests** pass, and all **48 stories** pass their render, interaction and accessibility checks.

## How to run the tests

| Command                  | What it does                                                 |
| ------------------------ | ------------------------------------------------------------ |
| `npm test`               | Runs the unit, component and integration tests in watch mode |
| `npm run test:run`       | Runs them once (used before committing)                      |
| `npm run test:coverage`  | Runs them once with a coverage report                        |
| `npm run test:storybook` | Runs every story as a test in a headless Chromium browser    |
| `npm run storybook`      | Opens Storybook to browse the components                     |

## Setup

Vitest is configured in `vite.config.ts` with **two projects**, so both kinds of test share the same Vite setup as the app:

- **`unit`** runs `src/**/*.test.{ts,tsx}` in **jsdom** (a simulated browser), with `src/test/setup.ts` running first.
- **`storybook`** turns every story into a test and runs it in a **real Chromium browser** through Playwright.

**`src/test/setup.ts`** adds the jest-dom matchers (such as `toBeInTheDocument()`), cleans up the DOM and `localStorage` after every test so tests can't affect each other, and mocks the browser features jsdom doesn't have (`matchMedia` and `scrollTo`).

**`src/test/test-utils.tsx`** provides `renderWithProviders()`, which renders a component inside a **fresh Redux store** and a `MemoryRouter`:

```tsx
const { store, user } = renderWithProviders(<Navbar />, {
    route: '/projects',
    preloadedState: { ui: { themeMode: 'dark', galleryLayout: 'grid' } },
});
```

Each test gets its own store, built with the same `setupStore()` function the app uses, so tests run against the real reducers rather than a fake store. The `route` option starts the test on any page, and `preloadedState` starts it in any state.

## Testing approach

The tests follow React Testing Library's principle: **test what the user sees and does, not how the component works inside.**

- Elements are found by their **role and accessible name**, e.g. `getByRole('button', { name: 'Send message' })`, the same way a screen reader finds them. This means the tests also check accessibility: if a button lost its label, its test would fail.
- Interactions use **`user-event`**, which simulates real typing, clicking and keyboard presses (including Tab and Escape), rather than firing single events.
- Tests check **results** (what appears on screen, the URL, the Redux state), not internal details like component state or CSS class names, so refactoring the code doesn't break them.

---

## 1. Unit tests

Unit tests check **pure logic** on its own, with no rendering.

### `src/features/theme/uiSlice.test.ts` (8 tests)

Tests the UI slice's reducers and its `localStorage` helper:

- The initial state (light mode, grid layout).
- `themeToggled` flips between light and dark, `themeModeChanged` sets a specific theme, and `galleryLayoutChanged` sets the gallery layout.
- Reducers **return a new state object** instead of changing the old one (immutability).
- `loadUiState()` uses valid saved preferences, follows the visitor's OS theme when nothing is saved, and ignores invalid or corrupted saved data instead of crashing.

```ts
it('themeToggled flips between light and dark', () => {
    const dark = uiReducer(lightGrid, themeToggled());
    expect(dark.themeMode).toBe('dark');

    expect(uiReducer(dark, themeToggled()).themeMode).toBe('light');
});
```

### `src/features/contact/validation.test.ts` (7 tests)

Tests the contact form's validation and sanitisation functions, which protect the form (see [`BEST-PRACTICES.md`](BEST-PRACTICES.md#1-input-validation-and-sanitisation)):

- `validateField`: every field is required, minimum lengths are checked, badly formatted emails are rejected (and valid ones accepted), and values over the length limits are rejected.
- `validateContactForm`: returns an error for every empty field, and no errors for a valid form.
- `sanitiseContactForm`: trims values, collapses extra spaces and removes control characters.

### `src/app/store.test.ts` (2 tests)

Checks that `setupStore()` creates a store containing all three slices, and that it starts from `preloadedState` and updates it through actions. The test helper and the Storybook decorator both depend on this.

## 2. Component tests

Component tests render **one component** and interact with it like a user.

### `src/components/Navbar/Navbar.test.tsx` (8 tests)

- It links to every page, and marks the current page with `aria-current` (Projects stays marked on a project's detail page too).
- On phones, the menu button opens the menu and moves focus into it.
- The close button **and** the Escape key close the menu and return focus to the menu button.
- Choosing a link navigates to that page and closes the menu.
- **Focus trap:** Tab stays inside the open menu instead of escaping to the page behind it.

```tsx
it('closes with Escape and returns focus to the menu button', async () => {
    const { user } = renderNavbar();
    await user.click(getMenuButton());

    await user.keyboard('{Escape}');

    expect(queryMenu()).not.toBeInTheDocument();
    expect(getMenuButton()).toHaveFocus();
});
```

### `src/features/theme/ThemeToggle.test.tsx` (6 tests)

- The button offers to switch to dark mode when the theme is light (its accessible name is "Switch to dark mode").
- Clicking it dispatches `themeToggled` and flips the theme; a second click switches back.
- It works with the keyboard (Enter and Space).
- It updates when the theme is changed from somewhere else in the app (it reads from the Redux store, not its own state).
- `useApplyTheme` applies the theme to the page: the `data-theme` attribute on `<html>` and the `theme-color` meta tag (the browser bar colour on phones).

## 3. Integration test

### `src/features/contact/ContactForm/ContactForm.test.tsx` (6 tests)

This is the integration test: it renders the **whole `ContactPage`** with a **real Redux store**, so the form component, the validation functions, the `contact` slice, the `submitContact` thunk and the page's success and error messages are all tested working together. Only the network call (`sendContactMessage`) is mocked, so the tests don't send real emails and don't depend on the internet.

The tests cover the full user journey:

- **Validation:** submitting an empty form shows an error for every field (marked `aria-invalid`) and moves focus to the first one. An invalid email shows an error when leaving the field, and an error clears as soon as the field is fixed.
- **Success:** while sending, the button is disabled and reads "Sending…"; the API is called with the **sanitised** values; then a success message appears and the form is emptied.
- **Failure:** when sending fails, an error message is shown, and nothing the visitor typed is lost.
- **Spam protection:** if the hidden honeypot field is filled in, the submission is silently ignored.

```tsx
it('shows "Sending…" while sending, then a success message and an empty form', async () => {
    // Keep the request "in flight" until the test decides to finish it
    let finishSending!: () => void;
    mockSend.mockImplementation(() => new Promise<void>((resolve) => (finishSending = resolve)));
    const { user } = renderWithProviders(<ContactPage />);

    await fillValidForm(user);
    await user.click(getSendButton());

    // Loading state: button disabled with a new label
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();

    // Values were sanitised (extra spaces removed) before being sent
    expect(mockSend).toHaveBeenCalledWith({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        subject: 'Internship',
        message: 'Hi Kieron, I would love to talk about a role.',
    });

    await act(async () => finishSending());

    expect(screen.getByRole('status')).toHaveTextContent('Your message was sent');
    expect(getField('Name')).toHaveValue('');
    expect(getSendButton()).toBeEnabled();
});
```

This one test file gives the most confidence, because it fails if **any** part of the chain breaks: the UI, the validation, the thunk or the reducer.

## Coverage

`npm run test:coverage` produces a coverage report (V8). Stories, test files and setup files are excluded so the numbers only reflect app code. The tests deliberately focus on the **logic and interactions that matter most** (state, validation, the contact form, navigation and keyboard accessibility) rather than chasing 100% coverage: simple presentational components are checked through Storybook instead.

---

## 4. The role of Storybook

Storybook is used to **build, document and test the reusable components on their own**, outside the app. It runs Storybook 11 with stories written in the CSF Next format.

### Components with stories

| Component     | Stories | Examples of what's shown                                                                                                                     |
| ------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`      | 13      | Primary, secondary and large; with an arrow or start icon; as a page link; hover, focus and active; disabled; loading; full width on a phone |
| `ProjectCard` | 10      | Default and with a screenshot; list layout; a long title; hover and focus; the loading skeleton; a grid on phone, tablet and desktop         |
| `FilterChip`  | 8       | Default, selected and without a count; hover, focus and active; an interactive filter group, also on a phone                                 |
| `TextField`   | 7       | Default, filled, with an error, multi-line; hover and focus; on a phone                                                                      |
| `StatCard`    | 5       | Default, with a suffix, a non-numeric value, a row of cards, a row on a phone                                                                |
| `ThemeToggle` | 5       | Light mode and dark mode; hover, focus and active                                                                                            |

### How Storybook is set up

- **`.storybook/preview.tsx`** loads the same fonts, design tokens and global CSS as the app, so components look exactly as they do on the site.
- A **decorator** wraps every story in `StoryProviders` (a fresh Redux store and a router), and stories can pass a `preloadedState` parameter, e.g. the `ThemeToggle` stories start in light or dark mode this way.
- **`storybook-addon-pseudo-states`** shows hover, focus and active states without needing a mouse, so every state can be seen side by side.
- **Viewports** show components at phone, tablet and desktop sizes.

### Storybook as a test tool

Storybook is not only documentation here; every story is also a test:

- **Render test:** `npm run test:storybook` runs all 48 stories in a real Chromium browser. Any story that throws an error fails.
- **Interaction tests:** 10 stories have a `play` function that interacts with the component and checks the result, for example the `Button` story checks that clicking calls `onClick` once, the `TextField` story types into the field and checks `onChange` was called for each letter, and the `FilterChip` group checks that choosing a chip changes which one has `aria-pressed="true"`.
- **Accessibility tests:** the a11y addon is set to `test: 'error'`, so **axe runs on every story** and any accessibility violation (such as low contrast or a missing label) **fails the test**. The `TextField` "With error" story also checks that the input is marked `aria-invalid` and that the error message is its accessible description, so screen readers announce it.

### Why both Vitest and Storybook

They cover different things:

|          | Vitest + Testing Library                | Storybook                                                 |
| -------- | --------------------------------------- | --------------------------------------------------------- |
| Best for | Logic, state, pages and user journeys   | The look and states of reusable components                |
| Runs in  | jsdom (fast, simulated)                 | A real browser                                            |
| Catches  | Broken logic, wrong state, broken flows | Visual problems, missing states, accessibility violations |

Unit and integration tests prove the app **works**; Storybook shows that each component **looks right in every state and is accessible**, and gives a place to develop components without clicking through the app to reach them.
