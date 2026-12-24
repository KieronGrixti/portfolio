/*
 * All About page text in one place.
 * TODO (Phase 0 content): replace the [placeholders] with your own details.
 */

export const ABOUT_INTRO = {
    lead: "I'm a software development student who loves turning designs into accessible, fast, well-tested interfaces. [Adjust to your own words.]",
    body: '[How you got into development, what you enjoy most and what you are looking for next.]',
};

export const QUICK_FACTS: { label: string; value: string }[] = [
    { label: 'Studying', value: '[Course name], MCAST' },
    { label: 'Based in', value: '[Location]' },
    { label: 'Focus', value: 'Front-end development & UI design' },
    { label: 'Open to', value: 'Internships & freelance work' },
];

export const SKILL_GROUPS: { title: string; skills: string[] }[] = [
    {
        title: 'Front-end',
        skills: [
            'React',
            'TypeScript',
            'Redux Toolkit',
            'React Router',
            'Next.js',
            'Vue 3',
            'HTML & CSS',
            'Tailwind CSS',
        ],
    },
    {
        title: 'Testing & quality',
        skills: ['Vitest', 'Testing Library', 'Playwright', 'Storybook', 'ESLint', 'Prettier'],
    },
    {
        title: 'Design',
        skills: ['Figma', 'Prototyping', 'Responsive design', 'Accessibility'],
    },
    {
        title: 'Also',
        skills: [
            'Firebase',
            'Python',
            'Raspberry Pi & IoT',
            'Unity & C#',
            'VR / XR',
            'Git & GitHub',
        ],
    },
];

export interface TimelineEntry {
    period: string;
    title: string;
    place: string;
    description: string;
    current?: boolean; // highlights the entry with an orange dot
}

export const TIMELINE: TimelineEntry[] = [
    {
        period: '[YEAR] — Present',
        title: '[Course name]',
        place: 'MCAST',
        description:
            '[What the course covers, e.g. advanced front-end, full stack, computer vision, IoT, XR.]',
        current: true,
    },
    {
        period: '[YEAR]',
        title: '[Role or experience]',
        place: '[Place]',
        description: '[What you did and one thing you learnt.]',
    },
    {
        period: '[YEAR]',
        title: '[Previous qualification]',
        place: '[School]',
        description: '[One line.]',
    },
];
