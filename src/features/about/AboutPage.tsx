import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import Button from '../../components/Button/Button';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Tag from '../../components/Tag/Tag';
import { ABOUT_INTRO, QUICK_FACTS, SKILL_GROUPS, TIMELINE } from './aboutContent';
import styles from './AboutPage.module.css';

const AboutPage: React.FC = () => {
    return (
        <>
            {/* React 19 moves this <title> into the document <head> */}
            <title>About · Kieron Grixti</title>

            {/* Intro + quick facts */}
            <section className={styles.intro} aria-labelledby="about-title">
                <div className={`container ${styles.introInner}`}>
                    <div className={styles.introText}>
                        <SectionHeading
                            level={1}
                            id="about-title"
                            eyebrow="// about"
                            title="A bit about me"
                        />
                        <p className={styles.lead}>{ABOUT_INTRO.lead}</p>
                        <p className={styles.body}>{ABOUT_INTRO.body}</p>
                        <div className={styles.actions}>
                            <Button
                                href="/resume.pdf"
                                download
                                size="lg"
                                endIcon={<DownloadRoundedIcon fontSize="small" />}
                            >
                                Download resume
                            </Button>
                            <Button to="/contact" size="lg" variant="secondary">
                                Get in touch
                            </Button>
                        </div>
                    </div>

                    <aside className={styles.facts} aria-labelledby="facts-title">
                        <h2 id="facts-title" className={styles.factsTitle}>
                            Quick facts
                        </h2>
                        <dl className={styles.factList}>
                            {QUICK_FACTS.map((fact) => (
                                <div key={fact.label} className={styles.fact}>
                                    <dt>{fact.label}</dt>
                                    <dd>{fact.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </div>
            </section>

            {/* Skills on the grey band */}
            <section className={styles.skills} aria-labelledby="skills-title">
                <div className="container">
                    <SectionHeading
                        id="skills-title"
                        eyebrow="01 / toolkit"
                        title="Skills & tools"
                    />
                    <ul className={styles.skillGrid}>
                        {SKILL_GROUPS.map((group) => (
                            <li key={group.title} className={styles.skillGroup}>
                                <h3 className={styles.skillTitle}>{group.title}</h3>
                                <ul className={styles.tagList} aria-label={`${group.title} skills`}>
                                    {group.skills.map((skill) => (
                                        <li key={skill}>
                                            <Tag>{skill}</Tag>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Education & experience timeline */}
            <section className={styles.journey} aria-labelledby="journey-title">
                <div className="container">
                    <SectionHeading
                        id="journey-title"
                        eyebrow="02 / journey"
                        title="Education & experience"
                    />
                    <ol className={styles.timeline}>
                        {TIMELINE.map((entry) => (
                            <li key={`${entry.period}-${entry.title}`} className={styles.entry}>
                                <span
                                    className={entry.current ? styles.dotCurrent : styles.dot}
                                    aria-hidden="true"
                                />
                                <p className={entry.current ? styles.periodCurrent : styles.period}>
                                    {entry.period}
                                </p>
                                <h3 className={styles.entryTitle}>
                                    {entry.title} · {entry.place}
                                </h3>
                                <p className={styles.entryText}>{entry.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </>
    );
};

export default AboutPage;
