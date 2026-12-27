import { memo, type ReactNode } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
    eyebrow?: string; // small mono label above the title, e.g. "01 / selected work"
    title: string;
    level?: 1 | 2; // h1 for page titles, h2 for sections
    id?: string; // lets a <section aria-labelledby="..."> point at this heading
    description?: ReactNode;
    action?: ReactNode; // e.g. an "All projects →" link on the right
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
    eyebrow,
    title,
    level = 2,
    id,
    description,
    action,
}) => {
    const Heading = level === 1 ? 'h1' : 'h2';

    return (
        <div className={styles.wrapper}>
            <div className={styles.text}>
                {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
                <Heading id={id} className={level === 1 ? styles.h1 : styles.h2}>
                    {title}
                    <span className={styles.dot} aria-hidden="true">
                        .
                    </span>
                </Heading>
                {description && <div className={styles.description}>{description}</div>}
            </div>
            {action && <div className={styles.action}>{action}</div>}
        </div>
    );
};

// Task 7 optimisation: the heading's text props rarely change, so skip
// re-rendering it when its parent page re-renders (e.g. while searching).
export default memo(SectionHeading);
