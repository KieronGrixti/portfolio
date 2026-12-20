import { useParams } from 'react-router-dom';
import ProjectNotFound from './ProjectNotFound';

// TEMPORARY: replaced in Phase 3 by a Redux selector that looks the project up in projects.json
const TEMP_PROJECT_IDS = ['hot-wheels-store', 'game-vault'];

const ProjectDetailPage: React.FC = () => {
    // Reads the :projectId part of the URL, e.g. /projects/game-vault → "game-vault"
    const { projectId = '' } = useParams<{ projectId: string }>();

    if (!TEMP_PROJECT_IDS.includes(projectId)) {
        return <ProjectNotFound projectId={projectId} />;
    }

    return <h1>Project: {projectId}</h1>;
};

export default ProjectDetailPage;