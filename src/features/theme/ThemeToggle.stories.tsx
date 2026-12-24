import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import ThemeToggle from './ThemeToggle';

const lightState = { ui: { themeMode: 'light', galleryLayout: 'grid' } };
const darkState = { ui: { themeMode: 'dark', galleryLayout: 'grid' } };

const meta = preview.meta({
    title: 'Features/ThemeToggle',
    component: ThemeToggle,
    tags: ['autodocs'],
    // Connected to Redux: each story starts its own store with this theme
    parameters: { preloadedState: lightState },
});

export const LightMode = meta.story({
    name: 'Light mode (shows moon)',
    // Also a test: clicking dispatches the toggle and the label flips
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Switch to dark mode' }));
        await expect(
            canvas.getByRole('button', { name: 'Switch to light mode' }),
        ).toBeInTheDocument();
    },
});

export const DarkMode = meta.story({
    name: 'Dark mode (shows sun)',
    parameters: { preloadedState: darkState },
});

export const Hover = meta.story({
    parameters: { pseudo: { hover: ['button'] } },
});

export const Focus = meta.story({
    name: 'Focus (keyboard)',
    parameters: { pseudo: { focusVisible: ['button'] } },
});

export const Active = meta.story({
    name: 'Active (pressed)',
    parameters: { pseudo: { active: ['button'] } },
});
