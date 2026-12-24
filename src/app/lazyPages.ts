import { lazy } from 'react';

/*
 * Code splitting (Task 1.3 / Task 7.1): each lazy page becomes its own JS chunk,
 * downloaded only when that route is visited. Home stays in the main bundle
 * because it's the landing page; the tiny ProjectsLayout and 404 do too.
 *
 * Kept in their own file (not router.tsx) so the react-refresh lint rule is happy:
 * a file should export only components for hot reload to work.
 */
export const AboutPage = lazy(() => import('../features/about/AboutPage'));
export const ProjectsPage = lazy(() => import('../features/projects/ProjectsPage'));
export const ProjectDetailPage = lazy(() => import('../features/projects/ProjectDetailPage'));
export const ContactPage = lazy(() => import('../features/contact/ContactPage'));
