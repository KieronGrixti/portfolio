import styles from './SkipLink.module.css';

/*
 * First focusable element on every page. Hidden off-screen until a keyboard
 * user presses Tab, then it slides into view so they can jump straight past
 * the navigation to the main content (WCAG 2.4.1 "Bypass Blocks").
 */
const SkipLink: React.FC = () => {
    return (
        <a href="#main" className={styles.skipLink}>
            Skip to content
        </a>
    );
};

export default SkipLink;