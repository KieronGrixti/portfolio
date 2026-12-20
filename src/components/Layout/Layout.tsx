import { Outlet } from 'react-router-dom';
import SkipLink from '../SkipLink/SkipLink';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import styles from './Layout.module.css';

const Layout: React.FC = () => {
    return (
        <div className={styles.shell}>
            <SkipLink />
            <Navbar />
            {/* TEMP: "container" + padding until Phase 4, when each page adds its own full-width sections */}
            <main id="main" tabIndex={-1} className={`container ${styles.main}`}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;