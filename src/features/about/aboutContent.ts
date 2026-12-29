/*
 * All About page text in one place: edit here, not in the components.
 */

export const ABOUT_INTRO = {
    lead: "I'm Kieron, a Creative Computing student at MCAST from Għaxaq, Malta. I love design and building things, and turning ideas into interfaces that look good and work well for everyone.",
    body: "I've always enjoyed designing and building projects, and with my love for computers and how fast the world is moving, IT felt like the best path for my future, so I went on to study multimedia software development at MCAST. Design is what I enjoy most, alongside IoT, but I'm just as comfortable developing, testing and documenting a project from start to finish. I'm now looking for a role where I can keep designing, building and learning.",
};

export const QUICK_FACTS: { label: string; value: string }[] = [
    { label: 'Studying', value: 'B.Sc. (Hons) Creative Computing, MCAST' },
    { label: 'Based in', value: 'Għaxaq, Malta' },
    { label: 'Focus', value: 'UI design, front-end & IoT' },
    { label: 'Open to', value: 'Full-time roles' },
];

export const SKILL_GROUPS: { title: string; skills: string[] }[] = [
    {
        title: 'Design',
        skills: ['Figma', 'Prototyping', 'Responsive design', 'Accessibility'],
    },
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
        skills: [
            'Vitest',
            'Testing Library',
            'Playwright',
            'Storybook',
            'ESLint',
            'Prettier',
            'Documentation',
            'Checklists',
        ],
    },
    {
        title: 'Also',
        skills: [
            'Firebase',
            'Python',
            'Raspberry Pi & IoT',
            'Unity & C#',
            'VR / XR',
            'AI tools',
            'Lovable',
            'GitHub',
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
        period: '2024 — Present',
        title: 'B.Sc. (Hons) in Creative Computing',
        place: 'MCAST',
        description:
            'Degree-level study (EQF level 6) covering advanced front-end development, full-stack, computer vision, IoT, XR and many more technologies.',
        current: true,
    },
    {
        period: '2025 — Present',
        title: 'Junior Tech Support',
        place: 'O|tech',
        description:
            'Started as an apprentice and stayed on alongside my degree: part-time during term, full-time in summer. I test new projects before and after launch, check that production runs smoothly, and give feedback through checklists and documentation. I also monitor dashboards to spot issues early and log them in Asana for the developers to fix.',
    },
    {
        period: '2024',
        title: 'Unity Certified Associate: Game Developer',
        place: 'Unity',
        description: 'Industry certification in Unity game development (valid until 2027).',
    },
    {
        period: '2022 — 2024',
        title: 'Advanced Diploma in Multimedia Software Development',
        place: 'MCAST',
        description: 'EQF level 4: foundations in software and multimedia development.',
    },
    {
        period: '2017 — 2022',
        title: 'Secondary education & SEC O-Levels',
        place: 'St Elias College',
        description:
            'Including Mathematics (grade 1), English and Graphical Communication (grade 2).',
    },
];
