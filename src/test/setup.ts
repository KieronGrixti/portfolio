// Runs before every unit test file (see the "unit" project in vite.config.ts)
import '@testing-library/jest-dom/vitest'; // adds matchers like toBeInTheDocument()
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Unmount rendered components and clear saved preferences between tests,
// so no test can affect another
afterEach(() => {
    cleanup();
    localStorage.clear();
});

// jsdom doesn't implement these browser APIs, but our code uses them
// (OS theme, reduced motion, scroll restoration), so provide simple fakes.
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
});

Object.defineProperty(window, 'scrollTo', { writable: true, value: vi.fn() });
