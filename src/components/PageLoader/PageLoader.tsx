import styles from './PageLoader.module.css';

/*
 * Suspense fallback shown while a lazy-loaded page's code downloads.
 * Grey blocks roughly shaped like a page, so the layout doesn't jump when
 * the real content arrives. role="status" announces it to screen readers.
 */
const PageLoader: React.FC = () => {
    return (
        <div className={`page ${styles.loader}`} role="status" aria-busy="true">
            <span className="srOnly">Loading page…</span>
            <div className={styles.bar} aria-hidden="true" />
            <div className={styles.blocks} aria-hidden="true">
                <div className={`${styles.block} ${styles.label}`} />
                <div className={`${styles.block} ${styles.title}`} />
                <div className={`${styles.block} ${styles.line}`} />
                <div className={`${styles.block} ${styles.lineShort}`} />
                <div className={styles.cards}>
                    <div className={`${styles.block} ${styles.card}`} />
                    <div className={`${styles.block} ${styles.card}`} />
                    <div className={`${styles.block} ${styles.card}`} />
                </div>
            </div>
        </div>
    );
};

export default PageLoader;
