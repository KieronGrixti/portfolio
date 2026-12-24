import { Link } from 'react-router-dom';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import styles from './ProjectNotFound.module.css';

interface ProjectNotFoundProps {
    projectId: string;
}

// Shown by the detail page when :projectId doesn't match any project
const ProjectNotFound: React.FC<ProjectNotFoundProps> = ({ projectId }) => {
    return (
        <section className={styles.notFound}>
            <nav aria-label="Breadcrumb">
                <ol className={styles.breadcrumb}>
                    <li>
                        <Link to="/projects">Projects</Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page">{projectId}</li>
                </ol>
            </nav>

            <p className={styles.label}>// /projects/{projectId}</p>
            <h1 className={styles.title}>
                Project not found
                <span className={styles.dot} aria-hidden="true">
                    .
                </span>
            </h1>
            <p className={styles.text}>
                There's no project at this address. It may have been renamed or removed.
            </p>

            <Link to="/projects" className={styles.back}>
                <ArrowBackRoundedIcon fontSize="small" />
                Back to projects
            </Link>
        </section>
    );
};

export default ProjectNotFound;
