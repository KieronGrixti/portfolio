import { useEffect, useRef, useState } from 'react';
import useCountUp from '../../hooks/useCountUp';
import styles from './StatCard.module.css';

interface StatCardProps {
    value: string; // e.g. "6", "15+", or a placeholder like "[N]+"
    label: string;
}

// Splits "15+" into the number (15) and the rest ("+"); null if it doesn't start with a number
const parseValue = (value: string) => {
    const match = value.match(/^(\d+)(.*)$/);
    return match ? { number: Number(match[1]), suffix: match[2] } : null;
};

// IntersectionObserver isn't available in some environments (e.g. the test runner)
const canObserve = typeof window !== 'undefined' && 'IntersectionObserver' in window;

const StatCard: React.FC<StatCardProps> = ({ value, label }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    const parsed = parseValue(value);

    // Start counting the first time the card is mostly visible
    useEffect(() => {
        const element = ref.current;
        if (!element || !canObserve) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.6 },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const count = useCountUp(parsed?.number ?? 0, inView || !canObserve);

    return (
        <div ref={ref} className={styles.stat}>
            <span className={styles.value}>
                {/* Animated number for sighted users; the real value for screen readers */}
                <span aria-hidden="true">{parsed ? `${count}${parsed.suffix}` : value}</span>
                <span className="srOnly">{value}</span>
            </span>
            <span className={styles.label}>{label}</span>
        </div>
    );
};

export default StatCard;
