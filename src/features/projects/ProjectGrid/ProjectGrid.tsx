import ProjectCard from '../ProjectCard/ProjectCard';
import type { Project } from '../../../types/project';
import styles from './ProjectGrid.module.css';

interface ProjectGridProps {
    projects: Project[];
    headingLevel?: 'h2' | 'h3';
    layout?: 'grid' | 'list';
}

// PRESENTATIONAL: renders whatever projects it's given. No Redux, no fetching.
const ProjectGrid: React.FC<ProjectGridProps> = ({
    projects,
    headingLevel = 'h3',
    layout = 'grid',
}) => {
    return (
        <ul className={layout === 'list' ? styles.list : styles.grid}>
            {projects.map((project) => (
                <li key={project.id}>
                    <ProjectCard project={project} headingLevel={headingLevel} layout={layout} />
                </li>
            ))}
        </ul>
    );
};

interface ProjectGridSkeletonProps {
    count?: number;
}

// Grey placeholder cards shown while projects load
export const ProjectGridSkeleton: React.FC<ProjectGridSkeletonProps> = ({ count = 3 }) => {
    return (
        <div role="status">
            <span className="srOnly">Loading projects…</span>
            <ul className={styles.grid} aria-hidden="true">
                {Array.from({ length: count }, (_, index) => (
                    <li key={index} className={styles.skeletonCard}>
                        <div className={styles.skeletonMedia} />
                        <div className={styles.skeletonBody}>
                            <div className={styles.skeletonLine} style={{ width: '40%' }} />
                            <div
                                className={styles.skeletonLine}
                                style={{ width: '70%', height: 22 }}
                            />
                            <div className={styles.skeletonLine} style={{ width: '95%' }} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProjectGrid;
