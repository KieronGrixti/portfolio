import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import PageLoader from '../../components/PageLoader/PageLoader';
import ErrorFallback from '../errors/ErrorFallback';
import ProjectDetail from './ProjectDetail/ProjectDetail';
import ProjectNotFound from './ProjectNotFound';
import useLoadProjects from './useLoadProjects';
import { projectSelected } from './projectsSlice';
import {
    selectAdjacentProjects,
    selectProjectById,
    selectProjectsError,
} from './projectsSelectors';

// CONTAINER: loads data, handles loading / error / not-found, and passes one project down.
const ProjectDetailPage: React.FC = () => {
    // Reads the :projectId part of the URL, e.g. /projects/game-vault → "game-vault"
    const { projectId = '' } = useParams<{ projectId: string }>();
    const dispatch = useAppDispatch();
    const status = useLoadProjects();
    const error = useAppSelector(selectProjectsError);
    const project = useAppSelector((state) => selectProjectById(state, projectId));
    const { previous, next } = useAppSelector((state) => selectAdjacentProjects(state, projectId));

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
                <title>Project not found · Kieron Grixti</title>
                <ProjectNotFound projectId={projectId} />
            </div>
        );
    }

    return (
        <>
            <title>{`${project.title} · Kieron Grixti`}</title>
            <ProjectDetail project={project} previous={previous} next={next} />
        </>
    );
};

export default ProjectDetailPage;
