import { useRouteError } from 'react-router-dom';
import ErrorFallback from './ErrorFallback';
import styles from './RouteErrorPage.module.css';

/*
 * React Router's errorElement for the root route: catches anything the
 * page-level ErrorBoundary can't, e.g. an error inside the Layout itself.
 * The Layout isn't available here, so it renders a standalone page.
 */
const RouteErrorPage: React.FC = () => {
    const error = useRouteError();

    return (
        <main id="main" className={`container ${styles.page}`}>
            <ErrorFallback error={error} />
        </main>
    );
};

export default RouteErrorPage;
