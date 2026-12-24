import { act, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setupStore } from '../../app/store';
import { renderWithProviders } from '../../test/test-utils';
import ThemeToggle from './ThemeToggle';
import useApplyTheme from './useApplyTheme';
import { themeModeChanged, themeToggled } from './uiSlice';

const lightState = { ui: { themeMode: 'light' as const, galleryLayout: 'grid' as const } };

// In the real app, App.tsx calls useApplyTheme; this small wrapper does the same
const ThemedToggle = () => {
    useApplyTheme();
    return <ThemeToggle />;
};

describe('ThemeToggle', () => {
    beforeEach(() => {
        // A clean <html> and the theme-color tag from index.html for every test
        document.head.innerHTML = '<meta name="theme-color" content="#fafafa" />';
        delete document.documentElement.dataset.theme;
    });

    it('offers to switch to dark mode when the theme is light', () => {
        renderWithProviders(<ThemeToggle />, { preloadedState: lightState });

        expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument();
    });

    it('dispatches themeToggled when clicked and flips the theme', async () => {
        const store = setupStore(lightState);
        const dispatchSpy = vi.spyOn(store, 'dispatch');
        const { user } = renderWithProviders(<ThemeToggle />, { store });

        await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));

        expect(dispatchSpy).toHaveBeenCalledWith(themeToggled());
        expect(store.getState().ui.themeMode).toBe('dark');
        expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
    });

    it('switches back to light on a second click', async () => {
        const { user, store } = renderWithProviders(<ThemeToggle />, {
            preloadedState: lightState,
        });
        const button = screen.getByRole('button');

        await user.click(button);
        await user.click(button);

        expect(store.getState().ui.themeMode).toBe('light');
    });

    it('works with the keyboard (Enter and Space)', async () => {
        const { user, store } = renderWithProviders(<ThemeToggle />, {
            preloadedState: lightState,
        });

        await user.tab(); // focus the button
        await user.keyboard('{Enter}');
        expect(store.getState().ui.themeMode).toBe('dark');

        await user.keyboard(' ');
        expect(store.getState().ui.themeMode).toBe('light');
    });

    it('updates when the theme is changed from somewhere else in the app', () => {
        const { store } = renderWithProviders(<ThemeToggle />, { preloadedState: lightState });

        act(() => {
            store.dispatch(themeModeChanged('dark'));
        });

        expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
    });

    it('applies the theme to the page: data-theme on <html> and the browser bar colour', async () => {
        const { user } = renderWithProviders(<ThemedToggle />, { preloadedState: lightState });
        const themeColor = document.querySelector('meta[name="theme-color"]');
        expect(document.documentElement.dataset.theme).toBe('light');

        await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));

        expect(document.documentElement.dataset.theme).toBe('dark');
        expect(themeColor).toHaveAttribute('content', '#0b0b0c');
    });
});
