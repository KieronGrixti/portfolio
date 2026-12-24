import { useEffect, useRef } from 'react';
import { useAppSelector } from '../../app/hooks';

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Side effect of the theme state: writes data-theme on <html> (which swaps every
 * CSS variable in tokens.css) and updates the mobile browser bar colour.
 *
 * On a theme CHANGE (not the first load) the swap runs inside a View Transition:
 * the browser snapshots the old page, applies the new theme, and cross-fades the
 * whole page at once. (Transitioning `color` on every element instead made nested
 * text lag behind, because each child fades from its parent's in-between colour.)
 * Browsers without the API, or users who prefer reduced motion, get an instant swap.
 */
const useApplyTheme = (): void => {
    const themeMode = useAppSelector((state) => state.ui.themeMode);
    const isFirstRun = useRef(true);

    useEffect(() => {
        const applyTheme = () => {
            document.documentElement.dataset.theme = themeMode;
            document
                .querySelector('meta[name="theme-color"]')
                ?.setAttribute('content', themeMode === 'dark' ? '#0b0b0c' : '#fafafa');
        };

        const canAnimate =
            !isFirstRun.current &&
            !prefersReducedMotion() &&
            typeof document.startViewTransition === 'function';
        isFirstRun.current = false;

        if (canAnimate) {
            document.startViewTransition(applyTheme);
        } else {
            applyTheme();
        }
    }, [themeMode]);
};

export default useApplyTheme;