import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import ViewListRoundedIcon from '@mui/icons-material/ViewListRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import FilterChip from '../../../components/FilterChip/FilterChip';
import type { GalleryLayout } from '../../theme/uiSlice';
import type { ProjectFilters as Filters, ProjectSort, ProjectTypeFilter } from '../projectsSlice';
import styles from './ProjectFilters.module.css';

const TYPE_OPTIONS: { value: ProjectTypeFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'web', label: 'Web' },
    { value: 'design', label: 'Design' },
    { value: 'iot', label: 'IoT' },
];

const SORT_OPTIONS: { value: ProjectSort; label: string }[] = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'az', label: 'A–Z' },
];

interface ProjectFiltersProps {
    filters: Filters;
    typeCounts: Record<ProjectTypeFilter, number>;
    layout: GalleryLayout;
    onTypeChange: (type: ProjectTypeFilter) => void;
    onSearchChange: (search: string) => void;
    onSortChange: (sort: ProjectSort) => void;
    onLayoutChange: (layout: GalleryLayout) => void;
}

// PRESENTATIONAL: shows the current filters and reports changes through callbacks
const ProjectFilters: React.FC<ProjectFiltersProps> = ({
    filters,
    typeCounts,
    layout,
    onTypeChange,
    onSearchChange,
    onSortChange,
    onLayoutChange,
}) => {
    return (
        <div className={styles.toolbar}>
            <div className={styles.chips} role="group" aria-label="Filter by type">
                {TYPE_OPTIONS.map((option) => (
                    <FilterChip
                        key={option.value}
                        label={option.label}
                        count={typeCounts[option.value]}
                        selected={filters.type === option.value}
                        onClick={() => onTypeChange(option.value)}
                    />
                ))}
            </div>

            <div className={styles.controls}>
                <label className={styles.search}>
                    <span className="srOnly">Search projects</span>
                    <SearchRoundedIcon className={styles.searchIcon} fontSize="small" />
                    <input
                        type="search"
                        value={filters.search}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Search name or tech"
                        className={styles.searchInput}
                    />
                </label>

                <label className={styles.sort}>
                    Sort
                    <span className={styles.selectWrap}>
                        <select
                            value={filters.sort}
                            onChange={(event) => onSortChange(event.target.value as ProjectSort)}
                            className={styles.select}
                        >
                            {SORT_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <ExpandMoreRoundedIcon className={styles.chevron} fontSize="small" />
                    </span>
                </label>

                <div className={styles.layoutToggle} role="group" aria-label="Layout">
                    <button
                        type="button"
                        className={styles.layoutButton}
                        aria-label="Grid view"
                        aria-pressed={layout === 'grid'}
                        onClick={() => onLayoutChange('grid')}
                    >
                        <GridViewRoundedIcon fontSize="small" />
                    </button>
                    <button
                        type="button"
                        className={styles.layoutButton}
                        aria-label="List view"
                        aria-pressed={layout === 'list'}
                        onClick={() => onLayoutChange('list')}
                    >
                        <ViewListRoundedIcon fontSize="small" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectFilters;
