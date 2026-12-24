import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import HomePage from '../features/home/HomePage';
import ProjectsLayout from '../features/projects/ProjectsLayout';
import NotFoundPage from '../features/errors/NotFoundPage';
import { AboutPage, ProjectsPage, ProjectDetailPage, ContactPage } from './lazyPages';
import RouteErrorPage from '../features/errors/RouteErrorPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        errorElement: <RouteErrorPage />,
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
