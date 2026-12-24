import styles from './HeroVisual.module.css';

// Decorative 3×3 grid of shapes in the site's colours. Hidden from screen readers.
const HeroVisual: React.FC = () => {
    return (
        <div className={styles.visual} aria-hidden="true">
            <div className={styles.grid}>
                <span className={`${styles.tile} ${styles.ring}`} />
                <span className={`${styles.tile} ${styles.orangeSquare}`} />
                <span className={`${styles.tile} ${styles.quarter}`} />
                <span className={`${styles.tile} ${styles.dots}`} />
                <span className={`${styles.tile} ${styles.orangeCircle}`} />
                <span className={`${styles.tile} ${styles.halfWrap}`}>
                    <span className={styles.half} />
                </span>
                <span className={`${styles.tile} ${styles.outlineSquare}`} />
                <span className={`${styles.tile} ${styles.letter}`}>K</span>
                <span className={`${styles.tile} ${styles.target}`}>
                    <span className={styles.targetDot} />
                </span>
            </div>
            <p className={styles.caption}>// shapes drift on hover</p>
        </div>
    );
};

export default HeroVisual;
