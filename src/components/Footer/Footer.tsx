import styles from './Footer.module.css';
import { CONTACT_LINKS } from '../../features/contact/contactContent';

const Footer: React.FC = () => {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.inner}`}>
                <p>© {year} Kieron Grixti · Built with React, Redux &amp; TypeScript</p>
                <ul className={styles.social}>
                    <li>
                        <a
                            href="https://github.com/KieronGrixti/portfolio"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View source
                        </a>
                    </li>
                    <li>
                        <a
                            href={CONTACT_LINKS.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a href={`mailto:${CONTACT_LINKS.email}`}>Email</a>
                    </li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;
