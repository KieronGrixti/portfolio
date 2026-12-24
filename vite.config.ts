/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

// React Compiler is intentionally DISABLED for this assessment (Task 7):
// baseline and optimised builds must be compared without automatic memoisation.
// - babel-plugin-react-compiler is NOT installed (see package.json)
// - no compiler preset is passed to the React plugin below
//
// For reference, enabling it would look like this (do not uncomment):
// import babel from '@rolldown/plugin-babel'
// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
// plugins: [react(), babel({ presets: [reactCompilerPreset()] })]

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    test: {
        // Coverage report: npm run test:coverage (unit tests only)
        coverage: {
            provider: 'v8',
            include: ['src/**/*.{ts,tsx}'],
            exclude: [
                'src/**/*.stories.tsx',
                'src/stories/**',
                'src/test/**',
                'src/main.tsx',
                'src/**/*.d.ts',
            ],
        },
        projects: [
            {
                // Unit, component and integration tests: fast, in jsdom (a fake browser in Node)
                extends: true,
                test: {
                    name: 'unit',
                    environment: 'jsdom',
                    include: ['src/**/*.test.{ts,tsx}'],
                    setupFiles: ['./src/test/setup.ts'],
                },
            },
            {
                // Storybook stories run as tests in a real (headless) Chromium browser
                extends: true,
                plugins: [
                    // The plugin will run tests for the stories defined in your Storybook config
                    // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                    storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),
                ],
                test: {
                    name: 'storybook',
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright({}),
                        instances: [{ browser: 'chromium' }],
                    },
                },
            },
        ],
    },
});
