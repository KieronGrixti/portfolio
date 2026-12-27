import { Link } from 'react-router-dom';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Button from '../../../components/Button/Button';
import Tag from '../../../components/Tag/Tag';
import type { Project, ProjectLink } from '../../../types/project';
import styles from './ProjectDetail.module.css';
import { DETAIL_IMAGE_SIZES, getSrcSet } from '../../../utils/images';

interface ProjectDetailProps {
    project: Project;
    previous: Project | null;
    next: Project | null;
}

const isPlaceholder = (url: string) => url.startsWith('[');

// External links open in a new tab; noopener/noreferrer stops the new page
// from accessing this one (a small but real security best practice)
const externalLinkProps = {
    target: '_blank',
    rel: 'noopener noreferrer',
} as const;

// PRESENTATIONAL: lays out one project. No Redux, no fetching.
const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, previous, next }) => {
    // Hide links that are still "[placeholder]" until real URLs are added in Phase 0
    const links = project.links.filter((link) => !isPlaceholder(link.url));
    const primaryLink = links.find((link) => link.kind === 'live' || link.kind === 'figma');
    const otherLinks = links.filter((link) => link !== primaryLink);

    const renderLinkButton = (link: ProjectLink, variant: 'primary' | 'secondary') => (
        <Button
            key={link.url}
            href={link.url}
            variant={variant}
            size="lg"
            endIcon={<ArrowOutwardRoundedIcon fontSize="small" />}
            {...externalLinkProps}
        >
            {link.kind === 'pdf' ? `${link.label}` : link.label.split(' (')[0]}
        </Button>
    );

    const meta = [
        { label: 'Role', value: project.role },
        { label: 'Team', value: project.team },
        { label: 'Type', value: project.typeLabel },
    ];

    return (
        <article>
            {/* Header */}
            <header className={`container ${styles.header}`}>
                <nav aria-label="Breadcrumb">
                    <ol className={styles.breadcrumb}>
                        <li>
                            <Link to="/projects">Projects</Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page">{project.title}</li>
                    </ol>
                </nav>

                <div className={styles.headerRow}>
                    <div className={styles.headerText}>
                        <p className={styles.eyebrow}>
                            {project.typeLabel} · {project.year}
                        </p>
                        <h1 className={styles.title}>
                            {project.title}
                            <span className={styles.dot} aria-hidden="true">
                                .
                            </span>
                        </h1>
                        <p className={styles.description}>{project.description}</p>
                    </div>

                    {links.length > 0 && (
                        <div className={styles.actions}>
                            {primaryLink && renderLinkButton(primaryLink, 'primary')}
                            {otherLinks.map((link) => renderLinkButton(link, 'secondary'))}
                        </div>
                    )}
                </div>

                {/* Main visual: screenshot, or placeholder until screenshots are added */}
                <div className={styles.media}>
                    {project.thumbnail ? (
                        <img
                            src={project.thumbnail}
                            srcSet={getSrcSet(project.thumbnail)}
                            sizes={DETAIL_IMAGE_SIZES}
                            alt={`Screenshot of ${project.title}`}
                            width={1600}
                            height={1000}
                            fetchPriority="high" // the main image of the page: load it first
                            decoding="async"
                            className={styles.image}
                        />
                    ) : (
                        <div className={styles.placeholder} aria-hidden="true">
                            <span className={styles.square} />
                            <span className={styles.circle} />
                        </div>
                    )}
                </div>

                <dl className={styles.meta}>
                    {meta.map((item) => (
                        <div key={item.label} className={styles.metaItem}>
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </header>

            {/* Write-up + sidebar on the grey band */}
            <div className={styles.band}>
                <div className={`container ${styles.content}`}>
                    <div className={styles.sections}>
                        {project.sections.map((section) => (
                            <section key={section.heading} className={styles.section}>
                                <h2 className={styles.sectionTitle}>{section.heading}</h2>
                                <p className={styles.sectionBody}>{section.body}</p>
                                {section.bullets && (
                                    <ul className={styles.bullets}>
                                        {section.bullets.map((bullet) => (
                                            <li key={bullet}>{bullet}</li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}
                    </div>

                    <aside className={styles.sidebar} aria-label="Project details">
                        <div className={styles.sideCard}>
                            <h2 className={styles.sideTitle}>Built with</h2>
                            <ul className={styles.tags}>
                                {project.stack.map((tech) => (
                                    <li key={tech}>
                                        <Tag>{tech}</Tag>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {links.length > 0 && (
                            <div className={styles.sideCard}>
                                <h2 className={styles.sideTitle}>Links</h2>
                                <ul className={styles.linkList}>
                                    {links.map((link) => (
                                        <li key={link.url}>
                                            <a href={link.url} {...externalLinkProps}>
                                                {link.label}
                                                <ArrowOutwardRoundedIcon fontSize="inherit" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </aside>
                </div>
            </div>

            {/* Previous / next */}
            <nav className={`container ${styles.pager}`} aria-label="More projects">
                {previous ? (
                    <Link to={`/projects/${previous.id}`} className={styles.pagerLink}>
                        <span className={styles.pagerLabel}>
                            <ArrowBackRoundedIcon fontSize="inherit" /> Previous
                        </span>
                        <span className={styles.pagerTitle}>{previous.title}</span>
                    </Link>
                ) : (
                    <span />
                )}
                {next && (
                    <Link
                        to={`/projects/${next.id}`}
                        className={`${styles.pagerLink} ${styles.pagerNext}`}
                    >
                        <span className={styles.pagerLabel}>
                            Next <ArrowForwardRoundedIcon fontSize="inherit" />
                        </span>
                        <span className={styles.pagerTitle}>{next.title}</span>
                    </Link>
                )}
            </nav>
        </article>
    );
};

export default ProjectDetail;
