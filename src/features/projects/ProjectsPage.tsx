import { useAppSelector } from '../../app/hooks';
import PageLoader from '../../components/PageLoader/PageLoader';
import ErrorFallback from '../errors/ErrorFallback';
import ProjectCard from './ProjectCard/ProjectCard';
import useLoadProjects from './useLoadProjects';
import { selectFilteredProjects, selectProjectsError } from './projectsSelectors';

// Temporary layout to test ProjectCard; the real gallery (filters, search, sort) comes later in Phase 4.
const ProjectsPage: React.FC = () => {
    const status = useLoadProjects();
    const error = useAppSelector(selectProjectsError);
    const projects = useAppSelector(selectFilteredProjects);

    // PageLoader already includes the .page wrapper
    if (status === 'idle' || status === 'loading') return <PageLoader />;

    if (status === 'failed') {
        return (
            <div className="page">
                <ErrorFallback error={error} />
            </div>
        );
    }

    return (
        <div className="page">
            <h1>Projects</h1>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem',
                    marginTop: '2rem',
                }}
            >
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} headingLevel="h2" />
                ))}
            </div>
        </div>
    );
};

export default ProjectsPage;