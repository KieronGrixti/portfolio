// What kind of project it is: drives the gallery filter chips (All · Web · Design · IoT)
export type ProjectType = 'web' | 'design' | 'iot';

export interface ProjectLink {
    label: string; // e.g. "Live site", "Source code"
    url: string;
    kind: 'live' | 'source' | 'figma' | 'pdf';
}

// One write-up block on the detail page, e.g. "How it was built"
export interface ProjectSection {
    heading: string;
    body: string;
    bullets?: string[];
}

export interface Project {
    id: string; // used in the URL: /projects/:projectId
    title: string;
    type: ProjectType;
    typeLabel: string; // small label on cards, e.g. "WEB · REACT"
    year: number;
    featured: boolean; // shown on the Home page
    summary: string; // one line for cards
    description: string; // two or three sentences for the detail page header
    role: string;
    timeline: string;
    team: string;
    stack: string[];
    links: ProjectLink[];
    thumbnail: string | null; // image path, or null until screenshots exist
    sections: ProjectSection[];
}
