import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { ProjectTypeFilter } from './projectsSlice';

// Simple selectors: just read a value from the state
export const selectAllProjects = (state: RootState) => state.projects.items;
export const selectProjectsStatus = (state: RootState) => state.projects.status;
export const selectProjectsError = (state: RootState) => state.projects.error;
export const selectProjectFilters = (state: RootState) => state.projects.filters;

/*
 * Memoised selectors (createSelector): the result is only recalculated when the
 * inputs change. Otherwise the same array is returned, so components using it
 * don't re-render just because some unrelated part of the store changed.
 * (The class todo app filtered inside useAppSelector, which returned a new
 * array on every dispatch; this avoids that.)
 */
export const selectFeaturedProjects = createSelector([selectAllProjects], (projects) =>
    projects.filter((project) => project.featured),
);

export const selectFilteredProjects = createSelector(
    [selectAllProjects, selectProjectFilters],
    (projects, { type, search, sort }) => {
        const query = search.trim().toLowerCase();

        const filtered = projects.filter((project) => {
            const matchesType = type === 'all' || project.type === type;
            const matchesSearch =
                query === '' ||
                project.title.toLowerCase().includes(query) ||
                project.stack.some((tech) => tech.toLowerCase().includes(query));
            return matchesType && matchesSearch;
        });

        // Copy before sorting: never sort the state array in place
        return [...filtered].sort((a, b) => {
            if (sort === 'az') return a.title.localeCompare(b.title);
            if (sort === 'oldest') return a.year - b.year;
            return b.year - a.year; // newest first
        });
    },
);

// Looks up one project by its URL id (e.g. "game-vault")
export const selectProjectById = createSelector(
    [selectAllProjects, (_state: RootState, projectId: string) => projectId],
    (projects, projectId) => projects.find((project) => project.id === projectId),
);

// How many projects of each type, for the numbers on the filter chips
export const selectProjectTypeCounts = createSelector([selectAllProjects], (projects) => {
    const counts: Record<ProjectTypeFilter, number> = {
        all: projects.length,
        web: 0,
        design: 0,
        iot: 0,
    };
    projects.forEach((project) => {
        counts[project.type] += 1;
    });
    return counts;
});

// The projects before and after this one (in projects.json order), for the prev/next links
export const selectAdjacentProjects = createSelector(
    [selectAllProjects, (_state: RootState, projectId: string) => projectId],
    (projects, projectId) => {
        const index = projects.findIndex((project) => project.id === projectId);
        return {
            previous: index > 0 ? projects[index - 1] : null,
            next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
        };
    },
);
