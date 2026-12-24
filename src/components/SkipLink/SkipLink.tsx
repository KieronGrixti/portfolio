import styles from './SkipLink.module.css';

/*
 * First focusable element on every page. Hidden off-screen until a keyboard
 * user presses Tab, then it slides into view so they can jump straight past
 * the navigation to the main content (WCAG 2.4.1 "Bypass Blocks").
 *
 * Focus is moved manually because Lenis intercepts #anchor clicks to animate
 * the scroll, which would otherwise skip the browser's built-in focus move.
 */
const SkipLink: React.FC = () => {
    const handleClick = () => {
        document.getElementById('main')?.focus({ preventScroll: true });
    };

    return (
        <a href="#main" className={styles.skipLink} onClick={handleClick}>
            Skip to content
        </a>
    );
};

export default SkipLink;
