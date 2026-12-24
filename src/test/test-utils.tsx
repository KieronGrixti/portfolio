import type { ReactElement, ReactNode } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { setupStore, type AppStore, type RootState } from '../app/store';

interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
    preloadedState?: Partial<RootState>; // start the store with specific state
    store?: AppStore; // or pass a store you created yourself
    route?: string; // the URL the router starts on
}

/*
 * Renders a component inside a fresh Redux store and an in-memory router,
 * like the real app does. Returns the store (to check state after actions),
 * a userEvent instance (to click and type like a real user), and every
 * Testing Library query.
 */
export const renderWithProviders = (
    ui: ReactElement,
    {
        preloadedState = {},
        store = setupStore(preloadedState),
        route = '/',
        ...renderOptions
    }: ExtendedRenderOptions = {},
) => {
    const Wrapper = ({ children }: { children: ReactNode }) => (
        <Provider store={store}>
            <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
        </Provider>
    );

    return {
        store,
        user: userEvent.setup(),
        ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    };
};
