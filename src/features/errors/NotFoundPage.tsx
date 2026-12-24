import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Button from '../../components/Button/Button';
import styles from './NotFoundPage.module.css';

// Catch-all route (*): shown for any URL that doesn't match a page
const NotFoundPage: React.FC = () => {
    return (
        <section className={`container ${styles.notFound}`} aria-labelledby="not-found-title">
            <title>Page not found · Kieron Grixti</title>

            <div className={styles.text}>
                <p className={styles.eyebrow}>// error 404</p>
                <h1 id="not-found-title" className={styles.title}>
                    This page wandered off
                    <span className={styles.dot} aria-hidden="true">
                        .
                    </span>
                </h1>
                <p className={styles.description}>
                    The link may be broken or the page may have moved. Try one of these instead.
                </p>
                <div className={styles.actions}>
                    <Button to="/" size="lg">
                        Back to home
                    </Button>
                    <Button
                        to="/projects"
                        size="lg"
                        variant="secondary"
                        endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                    >
                        See projects
                    </Button>
                </div>
            </div>

            {/* Decorative "404": the zero is a ring with an orange dot, like the hero shapes */}
            <div className={styles.visual} aria-hidden="true">
                <span>4</span>
                <span className={styles.zero}>
                    <span className={styles.zeroDot} />
                </span>
                <span>4</span>
            </div>
        </section>
    );
};

export default NotFoundPage;
