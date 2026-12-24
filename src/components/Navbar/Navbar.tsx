import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Logo from '../Logo/Logo';
import ThemeToggle from '../../features/theme/ThemeToggle';
import styles from './Navbar.module.css';

interface NavItem {
    to: string;
    label: string;
    end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About' },
    { to: '/projects', label: 'Projects' },
    { to: '/contact', label: 'Contact' },
];

// Everything inside the phone menu that can receive keyboard focus
const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

// NavLink passes isActive, so the current page gets the orange underline
// (it also sets aria-current="page" for screen readers automatically).
const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const burgerRef = useRef<HTMLButtonElement>(null);

    // After choosing a page: just close. Focus then moves to the new page's <main>
    // (handled by useFocusMainOnRouteChange in the Layout).
    const closeMenu = () => setMenuOpen(false);

    // Escape / ✕ button: close AND give focus back to the ☰ button,
    // so keyboard users continue from where they opened the menu.
    const closeMenuAndRestoreFocus = () => {
        setMenuOpen(false);
        burgerRef.current?.focus();
    };

    // While the phone menu is open:
    // - Escape closes it
    // - Tab / Shift+Tab are trapped inside it (focus wraps around instead of
    //   escaping to the hidden page behind)
    // - the page behind can't scroll
    useEffect(() => {
        if (!menuOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                burgerRef.current?.focus();
                return;
            }

            if (event.key !== 'Tab' || !menuRef.current) return;

            const focusable = Array.from(
                menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
            );
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement;
            const focusIsOutsideMenu = !menuRef.current.contains(active);

            if (event.shiftKey && (active === first || focusIsOutsideMenu)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (active === last || focusIsOutsideMenu)) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    return (
        <>
            <header className={styles.header}>
                <nav className={`container ${styles.nav}`} aria-label="Main">
                    <Logo />

                    <ul className={styles.links}>
                        {NAV_ITEMS.map((item) => (
                            <li key={item.to}>
                                <NavLink to={item.to} end={item.end} className={desktopLinkClass}>
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className={styles.actions}>
                        <a href="/resume.pdf" download className={styles.resume}>
                            <span className={styles.resumeLabel}>Resume</span>
                            <DownloadRoundedIcon fontSize="small" />
                        </a>
                        <ThemeToggle />
                        <button
                            ref={burgerRef}
                            type="button"
                            className={styles.burger}
                            aria-label="Open menu"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                            onClick={() => setMenuOpen(true)}
                        >
                            <MenuRoundedIcon />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Rendered outside <header>: the header's blur effect would otherwise
                trap this fixed overlay inside the 72px header bar. */}
            {menuOpen && (
                <div
                    ref={menuRef}
                    id="mobile-menu"
                    className={styles.mobileMenu}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                    data-lenis-prevent
                >
                    <div className={styles.mobileTop}>
                        <Logo onClick={closeMenu} />
                        <button
                            type="button"
                            className={styles.iconButton}
                            aria-label="Close menu"
                            onClick={closeMenuAndRestoreFocus}
                            autoFocus
                        >
                            <CloseRoundedIcon />
                        </button>
                    </div>

                    <nav aria-label="Mobile">
                        <ul className={styles.mobileLinks}>
                            {NAV_ITEMS.map((item, index) => (
                                <li key={item.to}>
                                    <NavLink
                                        to={item.to}
                                        end={item.end}
                                        className={styles.mobileLink}
                                        onClick={closeMenu}
                                    >
                                        <span className={styles.index}>
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <a href="/resume.pdf" download className={styles.mobileResume}>
                        Download resume <DownloadRoundedIcon fontSize="small" />
                    </a>
                </div>
            )}
        </>
    );
};

export default Navbar;
