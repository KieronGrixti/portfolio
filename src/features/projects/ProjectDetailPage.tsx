import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import PageLoader from '../../components/PageLoader/PageLoader';
import ErrorFallback from '../errors/ErrorFallback';
import ProjectNotFound from './ProjectNotFound';
import useLoadProjects from './useLoadProjects';
import { projectSelected } from './projectsSlice';
import { selectProjectById, selectProjectsError } from './projectsSelectors';

const ProjectDetailPage: React.FC = () => {
    // Reads the :projectId part of the URL, e.g. /projects/game-vault → "game-vault"
    const { projectId = '' } = useParams<{ projectId: string }>();
    const dispatch = useAppDispatch();
    const status = useLoadProjects();
    const error = useAppSelector(selectProjectsError);
    const project = useAppSelector((state) => selectProjectById(state, projectId));

    // Remember which project is open; clear it when leaving the page
    useEffect(() => {
        dispatch(projectSelected(projectId));
        return () => {
            dispatch(projectSelected(null));
        };
    }, [projectId, dispatch]);

    // PageLoader already includes the .page wrapper
    if (status === 'idle' || status === 'loading') return <PageLoader />;

    if (status === 'failed') {
        return (
            <div className="page">
                <ErrorFallback error={error} />
            </div>
        );
    }

    if (!project) {
        return (
            <div className="page">
                <ProjectNotFound projectId={projectId} />
            </div>
        );
    }

    // Placeholder output: the full detail layout is built later in Phase 4
    return (
        <div className="page">
            <h1>{project.title}</h1>
            <p>{project.description}</p>
        </div>
    );
};

export default ProjectDetailPage;