import { Link } from 'react-router-dom';
import styles from './Logo.module.css';

interface LogoProps {
    onClick?: () => void; // lets the phone menu close itself when the logo is clicked
}

const Logo: React.FC<LogoProps> = ({ onClick }) => {
    return (
        <Link
            to="/"
            className={styles.logo}
            aria-label="Kieron Grixti front-end developer, home"
            onClick={onClick}
        >
            <span className={styles.mark} aria-hidden="true">
                <span className={styles.back} />
                <span className={styles.front}>KG</span>
            </span>
            <span className={styles.text}>
                <span className={styles.name}>
                    Kieron <span className={styles.surname}>Grixti</span>
                </span>
                <span className={styles.tagline}>front-end developer</span>
            </span>
        </Link>
    );
};

export default Logo;