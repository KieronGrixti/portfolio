import styles from './FilterChip.module.css';

interface FilterChipProps {
    label: string;
    selected: boolean;
    count?: number;
    onClick: () => void;
}

// A toggle button: aria-pressed tells screen readers whether this filter is on
const FilterChip: React.FC<FilterChipProps> = ({ label, selected, count, onClick }) => {
    return (
        <button
            type="button"
            className={selected ? `${styles.chip} ${styles.selected}` : styles.chip}
            aria-pressed={selected}
            onClick={onClick}
        >
            {label}
            {count !== undefined && <span className={styles.count}>{count}</span>}
        </button>
    );
};

export default FilterChip;
