import { memo } from 'react';
import { Link } from 'react-router-dom';
import Tag from '../../../components/Tag/Tag';
import type { Project } from '../../../types/project';
import styles from './ProjectCard.module.css';
import { CARD_IMAGE_SIZES, getSrcSet } from '../../../utils/images';

interface ProjectCardProps {
    project: Project;
    headingLevel?: 'h2' | 'h3';
    layout?: 'grid' | 'list';
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    project,
    headingLevel = 'h3',
    layout = 'grid',
}) => {
    const Heading = headingLevel;

    return (
        <article
            className={layout === 'list' ? `${styles.card} ${styles.horizontal}` : styles.card}
        >
            <div className={styles.media}>
                {project.thumbnail ? (
                    <img
                        src={project.thumbnail}
                        srcSet={getSrcSet(project.thumbnail)}
                        sizes={CARD_IMAGE_SIZES}
                        alt="" // decorative here: the title already names the project
                        width={640}
                        height={400}
                        loading="lazy"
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

            <div className={styles.body}>
                <p className={styles.meta}>
                    {project.typeLabel} · {project.year}
                </p>
                <Heading className={styles.title}>
                    <Link to={`/projects/${project.id}`} className={styles.link}>
                        {project.title}
                    </Link>
                </Heading>
                <p className={styles.summary}>{project.summary}</p>
                <ul className={styles.tags} aria-label="Built with">
                    {project.stack.slice(0, 3).map((tech) => (
                        <li key={tech}>
                            <Tag>{tech}</Tag>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
};

// Task 7 optimisation: skip re-rendering a card when its props haven't changed.
// Typing in the search re-renders ProjectsPage, but each card's `project` object
// comes unchanged from the memoised selector, so the cards can be skipped.
export default memo(ProjectCard);
