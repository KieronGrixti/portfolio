import { Link } from 'react-router-dom';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import styles from './ErrorFallback.module.css';

interface ErrorFallbackProps {
    error?: unknown;
}

// Turns whatever was thrown into a readable one-liner for the details box
const describeError = (error: unknown): string =>
    error instanceof Error ? `${error.name}: ${error.message}` : String(error);

/*
 * Shown when a page fails to render or its lazy-loaded code fails to download.
 * "Reload page" does a full reload because React.lazy caches a failed import:
 * re-rendering alone would just fail again.
 */
const ErrorFallback: React.FC<ErrorFallbackProps> = ({ error }) => {
    return (
        <section className={styles.fallback} role="alert">
            <span className={styles.icon} aria-hidden="true">
                <WarningAmberRoundedIcon />
            </span>
            <p className={styles.label}>// something broke</p>
            <h1 className={styles.title}>
                Something went wrong
                <span className={styles.dot} aria-hidden="true">
                    .
                </span>
            </h1>
            <p className={styles.text}>
                This page didn't load properly. It's usually a network hiccup, so reloading should
                fix it.
            </p>

            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.primary}
                    onClick={() => window.location.reload()}
                >
                    <RefreshRoundedIcon fontSize="small" />
                    Reload page
                </button>
                <Link to="/" className={styles.secondary}>
                    Go to home
                </Link>
            </div>

            {error !== undefined && (
                <details className={styles.details}>
                    <summary>Technical details</summary>
                    <pre>{describeError(error)}</pre>
                </details>
            )}
        </section>
    );
};

export default ErrorFallback;
