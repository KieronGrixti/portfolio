import { describe, expect, it, vi } from 'vitest';
import uiReducer, {
    galleryLayoutChanged,
    loadUiState,
    themeModeChanged,
    themeToggled,
    UI_STORAGE_KEY,
    type UiState,
} from './uiSlice';

const lightGrid: UiState = { themeMode: 'light', galleryLayout: 'grid' };

describe('uiSlice reducer', () => {
    it('starts in light mode with the grid layout', () => {
        expect(uiReducer(undefined, { type: 'unknown' })).toEqual(lightGrid);
    });

    it('themeToggled flips between light and dark', () => {
        const dark = uiReducer(lightGrid, themeToggled());
        expect(dark.themeMode).toBe('dark');

        expect(uiReducer(dark, themeToggled()).themeMode).toBe('light');
    });

    it('themeModeChanged sets a specific theme', () => {
        expect(uiReducer(lightGrid, themeModeChanged('dark')).themeMode).toBe('dark');
    });

    it('galleryLayoutChanged sets the gallery layout', () => {
        expect(uiReducer(lightGrid, galleryLayoutChanged('list')).galleryLayout).toBe('list');
    });

    it('returns a new state object instead of changing the old one (immutability)', () => {
        const before = { ...lightGrid };

        const after = uiReducer(lightGrid, themeToggled());

        expect(after).not.toBe(lightGrid);
        expect(lightGrid).toEqual(before);
    });
});

describe('loadUiState', () => {
    it('uses valid saved preferences', () => {
        localStorage.setItem(
            UI_STORAGE_KEY,
            JSON.stringify({ themeMode: 'dark', galleryLayout: 'list' }),
        );

        expect(loadUiState()).toEqual({ themeMode: 'dark', galleryLayout: 'list' });
    });

    it("follows the visitor's OS theme when nothing is saved", () => {
        // Pretend the OS is set to dark mode, for this one call
        vi.mocked(window.matchMedia).mockReturnValueOnce({ matches: true } as MediaQueryList);

        expect(loadUiState().themeMode).toBe('dark');
    });

    it('ignores invalid or corrupted saved data and falls back to defaults', () => {
        localStorage.setItem(
            UI_STORAGE_KEY,
            JSON.stringify({ themeMode: 'purple', galleryLayout: 42 }),
        );
        expect(loadUiState()).toEqual(lightGrid);

        localStorage.setItem(UI_STORAGE_KEY, '{not valid json');
        expect(loadUiState()).toEqual(lightGrid);
    });
});
