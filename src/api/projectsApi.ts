import type { Project } from '../types/project';
import { ApiError, delay, shouldSimulateFailure } from './fakeNetwork';

// Pretend network latency so the loading skeleton is actually visible
export const PROJECTS_LATENCY_MS = 600;

const PROJECTS_URL = `${import.meta.env.BASE_URL}data/projects.json`;

export const fetchProjectsFromApi = async (): Promise<Project[]> => {
    await delay(PROJECTS_LATENCY_MS);

    if (shouldSimulateFailure('projects')) {
        throw new ApiError('Simulated failure while loading projects');
    }

    const response = await fetch(PROJECTS_URL);
    if (!response.ok) {
        throw new ApiError(`Could not load projects (HTTP ${response.status})`);
    }

    return (await response.json()) as Project[];
};
