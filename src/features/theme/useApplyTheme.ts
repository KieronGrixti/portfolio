import { useEffect } from 'react';
import { useAppSelector } from '../../app/hooks';

/*
 * Side effect of the theme state: writes data-theme on <html> (which swaps every
 * CSS variable in tokens.css) and updates the mobile browser bar colour.
 * Lives in one place so the toggle button can stay a simple dispatcher.
 */
const useApplyTheme = (): void => {
    const themeMode = useAppSelector((state) => state.ui.themeMode);

    useEffect(() => {
        document.documentElement.dataset.theme = themeMode;
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', themeMode === 'dark' ? '#0b0b0c' : '#fafafa');
    }, [themeMode]);
};

export default useApplyTheme;