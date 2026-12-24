import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import Button from '../../components/Button/Button';
import styles from './ProjectsLoadError.module.css';

interface ProjectsLoadErrorProps {
    message: string | null;
    onRetry: () => void;
}

const ProjectsLoadError: React.FC<ProjectsLoadErrorProps> = ({ message, onRetry }) => {
    return (
        <div className={styles.error} role="alert">
            <span className={styles.icon} aria-hidden="true">
                <RefreshRoundedIcon />
            </span>
            <p className={styles.title}>Couldn't load projects.</p>
            <p className={styles.text}>
                Something went wrong while fetching the project list. Check your connection and try
                again.
            </p>
            {message && <p className={styles.detail}>{message}</p>}
            <Button onClick={onRetry} size="lg">
                Try again
            </Button>
        </div>
    );
};

export default ProjectsLoadError;
