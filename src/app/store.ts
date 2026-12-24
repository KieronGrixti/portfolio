// store.ts is the single Redux store for the whole app: the single source of truth.

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import uiReducer, { loadUiState, UI_STORAGE_KEY } from '../features/theme/uiSlice';
import { saveToStorage } from '../utils/storage';
import projectsReducer from '../features/projects/projectsSlice';
import contactReducer from '../features/contact/contactSlice';

// All slices combined: exported so tests can build their own stores from it
export const rootReducer = combineReducers({
    ui: uiReducer,
    projects: projectsReducer,
    contact: contactReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/*
 * Store factory. The app calls it once below; tests call it for every test,
 * so each one starts from a fresh, isolated store (optionally pre-filled).
 * configureStore sets up sensible defaults: Redux DevTools support,
 * the thunk middleware, and dev-only mistake checks.
 */
export const setupStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];

// The app's store: starts from the visitor's saved preferences (or OS theme on a first visit)
export const store = setupStore({ ui: loadUiState() });

// Persist UI preferences: save to localStorage only when the ui slice actually changes
let previousUi = store.getState().ui;
store.subscribe(() => {
    const { ui } = store.getState();
    if (ui !== previousUi) {
        previousUi = ui;
        saveToStorage(UI_STORAGE_KEY, ui);
    }
});
