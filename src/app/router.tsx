import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import HomePage from '../features/home/HomePage';
import AboutPage from '../features/about/AboutPage';
import ProjectsLayout from '../features/projects/ProjectsLayout';
import ProjectsPage from '../features/projects/ProjectsPage';
import ProjectDetailPage from '../features/projects/ProjectDetailPage';
import ContactPage from '../features/contact/ContactPage';
import NotFoundPage from '../features/errors/NotFoundPage';

/*
 * Route structure (Task 1):
 *   /                      Home (landing page)
 *   /about                 About
 *   /projects              Projects layout  ─┬─ index      → gallery
 *                                            └─ :projectId → project detail (dynamic param)
 *   /contact               Contact
 *   *                      404 for anything else
 */
export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: 'about', element: <AboutPage /> },
            {
                path: 'projects',
                element: <ProjectsLayout />,
                children: [
                    { index: true, element: <ProjectsPage /> },
                    { path: ':projectId', element: <ProjectDetailPage /> },
                ],
            },
            { path: 'contact', element: <ContactPage /> },
            { path: '*', element: <NotFoundPage /> },
        ],
    },
]);