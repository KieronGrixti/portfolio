import { Outlet } from 'react-router-dom';
import SkipLink from '../SkipLink/SkipLink';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import styles from './Layout.module.css';
import { Suspense } from 'react';
import PageLoader from '../PageLoader/PageLoader';

const Layout: React.FC = () => {
    return (
        <div className={styles.shell}>
            <SkipLink />
            <Navbar />
            {/* TEMP: "container" + padding until Phase 4, when each page adds its own full-width sections */}
            <main id="main" tabIndex={-1} className={`container ${styles.main}`}>
                {/* While a lazy page's code downloads, show the skeleton.
                    Navbar and footer stay visible because Suspense is only around the page. */}
                <Suspense fallback={<PageLoader />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
};

export default Layout;