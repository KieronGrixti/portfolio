import { NavLink, Outlet } from 'react-router-dom';
import SkipLink from '../SkipLink/SkipLink';

/*
 * Shell around every page: skip link, header with navigation, the current
 * page (rendered by <Outlet />), and footer. NavLink automatically adds
 * aria-current="page" to the link for the page you're on.
 */
const Layout: React.FC = () => {
    return (
        <>
            <SkipLink />
            <header>
                <nav aria-label="Main">
                    <NavLink to="/" end>
                        Home
                    </NavLink>{' '}
                    <NavLink to="/about">About</NavLink>{' '}
                    <NavLink to="/projects">Projects</NavLink>{' '}
                    <NavLink to="/contact">Contact</NavLink>
                </nav>
            </header>
            <main id="main" tabIndex={-1} className="container">
                <Outlet />
            </main>
            <footer>© 2026 Kieron Grixti</footer>
        </>
    );
};

export default Layout;