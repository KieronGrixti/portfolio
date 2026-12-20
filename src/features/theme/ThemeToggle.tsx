import { useEffect, useState } from 'react';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import styles from './ThemeToggle.module.css';

type Theme = 'light' | 'dark';

// TEMPORARY: theme lives in local state for now. Phase 3 moves it to the Redux ui slice
// so it persists across reloads and can be shared (e.g. with the phone menu).
const ThemeToggle: React.FC = () => {
    const [theme, setTheme] = useState<Theme>(
        () => (document.documentElement.dataset.theme as Theme) ?? 'light',
    );

    // Writing data-theme on <html> swaps every CSS variable in tokens.css
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const isDark = theme === 'dark';

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {isDark ? (
                <LightModeOutlinedIcon fontSize="small" />
            ) : (
                <DarkModeOutlinedIcon fontSize="small" />
            )}
        </button>
    );
};

export default ThemeToggle;