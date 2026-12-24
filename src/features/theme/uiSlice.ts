import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadFromStorage } from '../../utils/storage';

export type ThemeMode = 'light' | 'dark';
export type GalleryLayout = 'grid' | 'list';

export interface UiState {
    themeMode: ThemeMode;
    galleryLayout: GalleryLayout;
}

export const UI_STORAGE_KEY = 'kg-portfolio:ui';

// Used when nothing valid is saved yet: follow the visitor's OS theme
const getDefaultUiState = (): UiState => ({
    themeMode: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    galleryLayout: 'grid',
});

/*
 * Builds the starting UI state for the store: saved preferences if they're
 * valid, defaults otherwise. Saved data is validated because anything in
 * localStorage could have been edited or come from an older version.
 */
export const loadUiState = (): UiState => {
    const defaults = getDefaultUiState();
    const saved = loadFromStorage<Partial<UiState>>(UI_STORAGE_KEY);

    return {
        themeMode:
            saved?.themeMode === 'light' || saved?.themeMode === 'dark'
                ? saved.themeMode
                : defaults.themeMode,
        galleryLayout:
            saved?.galleryLayout === 'grid' || saved?.galleryLayout === 'list'
                ? saved.galleryLayout
                : defaults.galleryLayout,
    };
};

// Plain default for the slice; the store replaces it with loadUiState() via preloadedState
const initialState: UiState = {
    themeMode: 'light',
    galleryLayout: 'grid',
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        themeToggled(state) {
            // Immer lets us "mutate" here; RTK produces a new immutable state
            state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
        },
        themeModeChanged(state, action: PayloadAction<ThemeMode>) {
            state.themeMode = action.payload;
        },
        galleryLayoutChanged(state, action: PayloadAction<GalleryLayout>) {
            state.galleryLayout = action.payload;
        },
    },
});

// ACTION CREATORS
// themeToggled()               => { type: 'ui/themeToggled' }
// themeModeChanged('dark')     => { type: 'ui/themeModeChanged', payload: 'dark' }
// galleryLayoutChanged('list') => { type: 'ui/galleryLayoutChanged', payload: 'list' }
export const { themeToggled, themeModeChanged, galleryLayoutChanged } = uiSlice.actions;

export default uiSlice.reducer;
