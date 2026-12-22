// store.ts is the single Redux store for the whole app: the single source of truth.

import { configureStore } from '@reduxjs/toolkit';
import uiReducer, { loadUiState, UI_STORAGE_KEY } from '../features/theme/uiSlice';
import { saveToStorage } from '../utils/storage';
import projectsReducer from '../features/projects/projectsSlice';
import contactReducer from '../features/contact/contactSlice';

// configureStore sets up sensible defaults: Redux DevTools support,
// the thunk middleware (for async logic later), and dev-only mistake checks.
export const store = configureStore({
    reducer: {
        ui: uiReducer,
        projects: projectsReducer,
        contact: contactReducer,
    },
    // Start from the visitor's saved preferences (or OS theme on a first visit)
    preloadedState: {
        ui: loadUiState(),
    },
});

// Persist UI preferences: save to localStorage only when the ui slice actually changes
let previousUi = store.getState().ui;
store.subscribe(() => {
    const { ui } = store.getState();
    if (ui !== previousUi) {
        previousUi = ui;
        saveToStorage(UI_STORAGE_KEY, ui);
    }
});

// Inferred from the store itself so they always stay in sync with the reducers
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;