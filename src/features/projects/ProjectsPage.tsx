import { useAppDispatch, useAppSelector } from '../../app/hooks';
import Button from '../../components/Button/Button';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import { galleryLayoutChanged } from '../theme/uiSlice';
import ProjectFilters from './ProjectFilters/ProjectFilters';
import ProjectGrid, { ProjectGridSkeleton } from './ProjectGrid/ProjectGrid';
import ProjectsLoadError from './ProjectsLoadError';
import useLoadProjects from './useLoadProjects';
import {
    fetchProjects,
    filtersReset,
    searchChanged,
    sortChanged,
    typeFilterChanged,
} from './projectsSlice';
import {
    selectFilteredProjects,
    selectProjectFilters,
    selectProjectsError,
    selectProjectTypeCounts,
} from './projectsSelectors';
import styles from './ProjectsPage.module.css';

/*
 * CONTAINER: the only part of the gallery that talks to Redux. It reads the
 * state, and hands data + callbacks to the presentational components below.
 *
 * Note for Task 7: the handlers here are NOT memoised (no useCallback) and the
 * cards are NOT wrapped in React.memo yet. This is the baseline we profile.
 */
const ProjectsPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const status = useLoadProjects();
    const error = useAppSelector(selectProjectsError);
    const projects = useAppSelector(selectFilteredProjects);
    const filters = useAppSelector(selectProjectFilters);
    const typeCounts = useAppSelector(selectProjectTypeCounts);
    const layout = useAppSelector((state) => state.ui.galleryLayout);

    const projectWord = projects.length === 1 ? 'project' : 'projects';

    return (
        <>
            <title>Projects · Kieron Grixti</title>

            <section className={styles.intro} aria-labelledby="projects-title">
                <div className="container">
                    <SectionHeading
                        level={1}
                        id="projects-title"
                        eyebrow="// projects"
                        title="Things I've built"
                        description="Web apps, design prototypes and IoT experiments. Pick a project to see how it was made."
                    />
                </div>
            </section>

            <section className={styles.gallery} aria-label="Project gallery">
                <div className="container">
                    {status === 'failed' ? (
                        <ProjectsLoadError
                            message={error}
                            onRetry={() => dispatch(fetchProjects())}
                        />
                    ) : (
                        <>
                            <ProjectFilters
                                filters={filters}
                                typeCounts={typeCounts}
                                layout={layout}
                                onTypeChange={(type) => dispatch(typeFilterChanged(type))}
                                onSearchChange={(search) => dispatch(searchChanged(search))}
                                onSortChange={(sort) => dispatch(sortChanged(sort))}
                                onLayoutChange={(newLayout) =>
                                    dispatch(galleryLayoutChanged(newLayout))
                                }
                            />

                            {status !== 'succeeded' ? (
                                <ProjectGridSkeleton count={6} />
                            ) : (
                                <>
                                    {/* role="status": screen readers announce the new count after filtering */}
                                    <p className={styles.count} role="status">
                                        Showing {projects.length} {projectWord}
                                    </p>

                                    {projects.length === 0 ? (
                                        <div className={styles.empty}>
                                            <p className={styles.emptyTitle}>
                                                No projects match your filters.
                                            </p>
                                            <Button
                                                variant="secondary"
                                                onClick={() => dispatch(filtersReset())}
                                            >
                                                Clear filters
                                            </Button>
                                        </div>
                                    ) : (
                                        <ProjectGrid
                                            projects={projects}
                                            layout={layout}
                                            headingLevel="h2"
                                        />
                                    )}
                                </>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
};

export default ProjectsPage;
