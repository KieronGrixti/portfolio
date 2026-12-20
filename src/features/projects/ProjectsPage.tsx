import { Link } from 'react-router-dom';

// Temporary links to test the dynamic route; replaced by the real gallery in Phase 4.
const ProjectsPage: React.FC = () => {
    return (
        <>
            <h1>Projects</h1>
            <ul>
                <li>
                    <Link to="/projects/hot-wheels-store">Hot Wheels Store</Link>
                </li>
                <li>
                    <Link to="/projects/game-vault">Game Vault</Link>
                </li>
            </ul>
        </>
    );
};

export default ProjectsPage;