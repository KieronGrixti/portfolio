import { Link } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import useLoadProjects from '../projects/useLoadProjects';
import { selectFeaturedProjects } from '../projects/projectsSelectors';
import ProjectGrid, { ProjectGridSkeleton } from '../projects/ProjectGrid/ProjectGrid';

/*
 * CONTAINER: knows about Redux (loads projects, selects the featured ones)
 * and hands plain data to the presentational ProjectGrid.
 */
const FeaturedProjects: React.FC = () => {
    const status = useLoadProjects();
    const featured = useAppSelector(selectFeaturedProjects);

    if (status === 'failed') {
        return (
            <p role="alert">
                Featured projects couldn't be loaded. <Link to="/projects">See all projects</Link>
            </p>
        );
    }

    if (status !== 'succeeded') {
        return <ProjectGridSkeleton count={3} />;
    }

    return <ProjectGrid projects={featured.slice(0, 3)} headingLevel="h3" />;
};

export default FeaturedProjects;
