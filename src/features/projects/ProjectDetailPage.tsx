import { useParams } from 'react-router-dom';

const ProjectDetailPage: React.FC = () => {
    // Reads the :projectId part of the URL, e.g. /projects/game-vault → "game-vault"
    const { projectId } = useParams<{ projectId: string }>();

    return <h1>Project: {projectId}</h1>;
};

export default ProjectDetailPage;