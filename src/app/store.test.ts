import { describe, expect, it } from 'vitest';
import { setupStore } from './store';
import { themeToggled } from '../features/theme/uiSlice';

describe('setupStore', () => {
    it('creates a store containing all three slices', () => {
        const store = setupStore();

        expect(Object.keys(store.getState())).toEqual(['ui', 'projects', 'contact']);
    });

    it('starts from preloaded state and updates it through actions', () => {
        const store = setupStore({ ui: { themeMode: 'light', galleryLayout: 'grid' } });

        store.dispatch(themeToggled());

        expect(store.getState().ui.themeMode).toBe('dark');
    });
});
