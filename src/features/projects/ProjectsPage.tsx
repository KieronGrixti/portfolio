import { Link } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import PageLoader from '../../components/PageLoader/PageLoader';
import ErrorFallback from '../errors/ErrorFallback';
import useLoadProjects from './useLoadProjects';
import { selectFilteredProjects, selectProjectsError } from './projectsSelectors';

// Temporary list to prove the data flow; the real gallery is built in Phase 4.
const ProjectsPage: React.FC = () => {
    const status = useLoadProjects();
    const error = useAppSelector(selectProjectsError);
    const projects = useAppSelector(selectFilteredProjects);

    if (status === 'idle' || status === 'loading') return <PageLoader />;
    if (status === 'failed') return <ErrorFallback error={error} />;

    return (
        <>
            <h1>Projects</h1>
            <ul>
                {projects.map((project) => (
                    <li key={project.id}>
                        <Link to={`/projects/${project.id}`}>{project.title}</Link> ({project.year})
                    </li>
                ))}
            </ul>
        </>
    );
};

export default ProjectsPage;