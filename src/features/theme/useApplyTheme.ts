import { useEffect, useRef } from 'react';
import { useAppSelector } from '../../app/hooks';

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Side effect of the theme state: writes data-theme on <html> (which swaps every
 * CSS variable in tokens.css) and updates the mobile browser bar colour.
 * On a theme CHANGE (not the first load) it briefly adds .theme-transition so
 * colours cross-fade, unless the user prefers reduced motion.
 */
const useApplyTheme = (): void => {
    const themeMode = useAppSelector((state) => state.ui.themeMode);
    const isFirstRun = useRef(true);

    useEffect(() => {
        const root = document.documentElement;

        if (!isFirstRun.current && !prefersReducedMotion()) {
            root.classList.add('theme-transition');
            window.setTimeout(() => root.classList.remove('theme-transition'), 400);
        }
        isFirstRun.current = false;

        root.dataset.theme = themeMode;
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', themeMode === 'dark' ? '#0b0b0c' : '#fafafa');
    }, [themeMode]);
};

export default useApplyTheme;