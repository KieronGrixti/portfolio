/// <reference types="vite/client" />
import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '../src/styles/tokens.css';
import '../src/styles/global.css';
import StoryProviders from './StoryProviders';

export default definePreview({
    addons: [addonA11y(), addonDocs(), addonPseudoStates()],
    decorators: [
        // Every story gets its own Redux store and a router (see StoryProviders.tsx)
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
