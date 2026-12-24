import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { themeToggled } from './uiSlice';
import styles from './ThemeToggle.module.css';

const ThemeToggle: React.FC = () => {
    const themeMode = useAppSelector((state) => state.ui.themeMode);
    const dispatch = useAppDispatch();
    const isDark = themeMode === 'dark';

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={() => dispatch(themeToggled())}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {/* key changes with the theme, so React swaps the element and the spin-in replays */}
            <span key={themeMode} className={styles.icon}>
                {isDark ? (
                    <LightModeOutlinedIcon fontSize="small" />
                ) : (
                    <DarkModeOutlinedIcon fontSize="small" />
                )}
            </span>
        </button>
    );
};

export default ThemeToggle;
