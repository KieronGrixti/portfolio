import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Button from '../../components/Button/Button';
import Marquee from '../../components/Marquee/Marquee';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import StatCard from '../../components/StatCard/StatCard';
import FeaturedProjects from './FeaturedProjects';
import HeroVisual from './HeroVisual/HeroVisual';
import { HERO, SKILLS, STATS } from './homeContent';
import styles from './HomePage.module.css';

const arrow = <ArrowForwardRoundedIcon fontSize="small" />;

const HomePage: React.FC = () => {
    return (
        <>
            {/* Hero */}
            <section className={styles.hero} aria-labelledby="hero-title">
                <div className={`container ${styles.heroInner}`}>
                    <div className={styles.heroText}>
                        <p className={styles.eyebrow}>// hi, I'm</p>
                        <h1 id="hero-title" className={styles.name}>
                            Kieron Grixti
                            <span className={styles.dot} aria-hidden="true">
                                .
                            </span>
                        </h1>
                        <p className={styles.role}>{HERO.role}</p>
                        <p className={styles.bio}>{HERO.bio}</p>

                        <ul className={styles.stats}>
                            {STATS.map((stat) => (
                                <li key={stat.label}>
                                    <StatCard value={stat.value} label={stat.label} />
                                </li>
                            ))}
                        </ul>

                        <div className={styles.actions}>
                            <Button to="/projects" size="lg" endIcon={arrow}>
                                View projects
                            </Button>
                            <Button to="/contact" size="lg" variant="secondary">
                                Get in touch
                            </Button>
                        </div>
                    </div>

                    <HeroVisual />
                </div>
            </section>

            {/* Skills strip */}
            <Marquee items={SKILLS} label="Skills" />

            {/* Featured projects on the grey band */}
            <section className={styles.featured} aria-labelledby="featured-title">
                <div className="container">
                    <SectionHeading
                        id="featured-title"
                        eyebrow="01 / selected work"
                        title="Featured projects"
                        action={
                            <Button to="/projects" variant="secondary" endIcon={arrow}>
                                All projects
                            </Button>
                        }
                    />
                    <FeaturedProjects />
                </div>
            </section>

            {/* Contact call to action */}
            <section className={styles.cta} aria-labelledby="cta-title">
                <div className="container">
                    <div className={styles.ctaCard}>
                        <div className={styles.ctaText}>
                            <h2 id="cta-title" className={styles.ctaTitle}>
                                Have a role or project in mind<span className={styles.dot}>?</span>
                            </h2>
                            <p>
                                I'm open to full-time roles in front-end development and UI design.
                            </p>
                        </div>
                        <Button to="/contact" size="lg" endIcon={arrow}>
                            Let's talk
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;
