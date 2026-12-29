import { useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { setupStore, type RootState } from '../src/app/store';

interface StoryProvidersProps {
    preloadedState?: Partial<RootState>;
    children: ReactNode;
}

// Gives every story its own fresh Redux store (optionally pre-filled with
// parameters.preloadedState) and a router, like the real app.
const StoryProviders: React.FC<StoryProvidersProps> = ({ preloadedState, children }) => {
    const [store] = useState(() => setupStore(preloadedState));
    return (
        <Provider store={store}>
            <MemoryRouter>{children}</MemoryRouter>
        </Provider>
    );
};

export default StoryProviders;
