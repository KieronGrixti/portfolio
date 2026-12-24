import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import type { Project } from '../../../types/project';
import ProjectGrid, { ProjectGridSkeleton } from '../ProjectGrid/ProjectGrid';
import ProjectCard from './ProjectCard';

// A stand-in screenshot (inline SVG), so stories don't need real image files
const demoImage = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400" fill="#EA580C"/><text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="36" text-anchor="middle" dominant-baseline="middle">Screenshot</text></svg>',
)}`;

const sampleProject: Project = {
    id: 'sample-shop',
    title: 'Sample Shop',
    type: 'web',
    typeLabel: 'WEB · REACT',
    year: 2026,
    featured: true,
    summary: 'An online shop with a cart, filters and a checkout flow.',
    description: 'A sample project used in Storybook.',
    role: 'Front-end developer',
    timeline: '6 weeks',
    team: 'Solo',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Vite'],
    links: [],
    thumbnail: null,
    sections: [],
};

const fixedWidth = (width: number) => (Story: React.ComponentType) => (
    <div style={{ width }}>
        <Story />
    </div>
);

const meta = preview.meta({
    title: 'Features/ProjectCard',
    component: ProjectCard,
    tags: ['autodocs'],
    args: { project: sampleProject, layout: 'grid', headingLevel: 'h3' },
});

// ── Props ───────────────────────────────────────────
export const Default = meta.story({
    name: 'Default (placeholder image)',
    // Also a test: the whole card links to the project's detail page
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'Sample Shop' })).toHaveAttribute(
            'href',
            '/projects/sample-shop',
        );
    },
    decorators: [fixedWidth(360)],
});

export const WithScreenshot = meta.story({
    args: { project: { ...sampleProject, thumbnail: demoImage } },
    decorators: [fixedWidth(360)],
});

export const ListLayout = meta.story({
    name: 'List layout',
    args: { layout: 'list', project: { ...sampleProject, thumbnail: demoImage } },
    decorators: [fixedWidth(760)],
});

export const LongTitle = meta.story({
    name: 'Long title and summary',
    args: {
        project: {
            ...sampleProject,
            title: 'Smart Clothes Folding System with Computer Vision',
            summary:
                'An IoT prototype that detects a garment with a camera and folds it automatically, with a live web dashboard.',
        },
    },
    decorators: [fixedWidth(360)],
});

// ── Interaction states ──────────────────────────────
export const Hover = meta.story({
    parameters: { pseudo: { hover: ['article'] } },
    decorators: [fixedWidth(360)],
});

export const Focus = meta.story({
    name: 'Focus (keyboard)',
    parameters: { pseudo: { focusVisible: ['a'] } },
    decorators: [fixedWidth(360)],
});

// ── Loading ─────────────────────────────────────────
export const Loading = meta.story({
    name: 'Loading (skeleton)',
    render: () => <ProjectGridSkeleton count={1} />,
    decorators: [fixedWidth(360)],
});

// ── In a grid, at different screen sizes ────────────
const threeProjects = [
    sampleProject,
    {
        ...sampleProject,
        id: 'two',
        title: 'Game Vault',
        typeLabel: 'WEB · VUE',
        thumbnail: demoImage,
    },
    {
        ...sampleProject,
        id: 'three',
        title: 'SoleStyle',
        typeLabel: 'DESIGN · FIGMA',
        type: 'design' as const,
    },
];

export const GridOnPhone = meta.story({
    name: 'Grid on a phone',
    render: () => <ProjectGrid projects={threeProjects} />,
    parameters: { layout: 'padded' },
    globals: { viewport: { value: 'mobile1', isRotated: false } },
});

export const GridOnTablet = meta.story({
    name: 'Grid on a tablet',
    render: () => <ProjectGrid projects={threeProjects} />,
    parameters: { layout: 'padded' },
    globals: { viewport: { value: 'tablet', isRotated: false } },
});

export const GridOnDesktop = meta.story({
    name: 'Grid on desktop',
    render: () => <ProjectGrid projects={threeProjects} />,
    parameters: { layout: 'padded' },
});
