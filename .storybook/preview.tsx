import { useState, type ReactNode } from 'react';
import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '../src/styles/tokens.css';
import '../src/styles/global.css';
import { setupStore, type RootState } from '../src/app/store';

// Gives every story its own fresh Redux store (optionally pre-filled with
// parameters.preloadedState) and a router, like the real app.
const StoryProviders = ({
    preloadedState,
    children,
}: {
    preloadedState?: Partial<RootState>;
    children: ReactNode;
}) => {
    const [store] = useState(() => setupStore(preloadedState));
    return (
        <Provider store={store}>
            <MemoryRouter>{children}</MemoryRouter>
        </Provider>
    );
};

export default definePreview({
    addons: [addonA11y(), addonDocs(), addonPseudoStates()],
    decorators: [
        (Story, { parameters }) => (
            <StoryProviders preloadedState={parameters.preloadedState}>
                <Story />
            </StoryProviders>
        ),
    ],
    parameters: {
        layout: 'centered',
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        // Run the accessibility checks on every story and show violations as errors
        a11y: { test: 'error' },
    },
});