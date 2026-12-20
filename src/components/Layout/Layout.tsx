import { Suspense } from 'react';
import SkipLink from '../SkipLink/SkipLink';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import PageLoader from '../PageLoader/PageLoader';
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary';
import styles from './Layout.module.css';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import useFocusMainOnRouteChange from '../../hooks/useFocusMainOnRouteChange';
import useSmoothScroll from '../../hooks/useSmoothScroll';

const Layout: React.FC = () => {
    const location = useLocation();
    useFocusMainOnRouteChange();
    useSmoothScroll();

    return (
        <div className={styles.shell}>
            <SkipLink />
            <Navbar />
            {/* TEMP: "container" + padding until Phase 4, when each page adds its own full-width sections */}
            <main id="main" tabIndex={-1} className={`container ${styles.main}`}>
                {/* key = current path: navigating to another page resets the boundary,
                    so an error on one page doesn't stick when you click elsewhere */}
                <ErrorBoundary key={location.pathname}>
                    <Suspense fallback={<PageLoader />}>
                        <Outlet />
                    </Suspense>
                </ErrorBoundary>
            </main>
            <ScrollRestoration />
            <Footer />
        </div>
    );
};

export default Layout;