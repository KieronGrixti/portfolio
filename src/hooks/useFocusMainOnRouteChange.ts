import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/*
 * After navigating to a different page, move keyboard focus to <main id="main">.
 * Without this, focus stays on the nav link that was clicked, so keyboard users
 * would have to Tab through the navbar again, and screen readers wouldn't
 * notice the page changed.
 *
 * Compares against the previous path (instead of a "first render" flag) so it
 * doesn't fire on the first load, including React StrictMode's double-run in dev.
 */
const useFocusMainOnRouteChange = (): void => {
    const { pathname } = useLocation();
    const previousPathname = useRef(pathname);

    useEffect(() => {
        if (previousPathname.current === pathname) return;
        previousPathname.current = pathname;

        // preventScroll: ScrollRestoration already handles the scroll position
        document.getElementById('main')?.focus({ preventScroll: true });
    }, [pathname]);
};

export default useFocusMainOnRouteChange;
