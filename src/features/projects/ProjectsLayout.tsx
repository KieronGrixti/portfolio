import { Outlet } from 'react-router-dom';

/*
 * Parent route for /projects. Its children (the gallery and each project's
 * detail page) render inside <Outlet />, which makes these "nested routes".
 * Anything shared by every projects page can live here later.
 */
const ProjectsLayout: React.FC = () => {
    return <Outlet />;
};

export default ProjectsLayout;
