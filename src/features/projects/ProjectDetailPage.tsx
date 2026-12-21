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

    if (status === 'idle' || status === 'loading') return <PageLoader />;
    if (status === 'failed') return <ErrorFallback error={error} />;
    if (!project) return <ProjectNotFound projectId={projectId} />;

    // Placeholder output: the full detail layout is built in Phase 4
    return (
        <>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
        </>
    );
};

export default ProjectDetailPage;