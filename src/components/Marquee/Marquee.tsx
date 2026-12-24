import styles from './Marquee.module.css';

interface MarqueeProps {
    items: string[];
    label: string; // what screen readers call the list, e.g. "Skills"
}

/*
 * Endless scrolling strip. The list is rendered twice side by side and both
 * copies slide left by their own width, so the loop is seamless. The second
 * copy is aria-hidden so screen readers only read the items once.
 * Pauses on hover; with reduced motion it doesn't move at all.
 */
const Marquee: React.FC<MarqueeProps> = ({ items, label }) => {
    const renderItems = () =>
        items.map((item) => (
            <li key={item} className={styles.item}>
                {item}
                <span className={styles.separator} aria-hidden="true">
                    ✦
                </span>
            </li>
        ));

    return (
        <div className={styles.marquee}>
            <ul className={styles.track} aria-label={label}>
                {renderItems()}
            </ul>
            <ul className={styles.track} aria-hidden="true">
                {renderItems()}
            </ul>
        </div>
    );
};

export default Marquee;
