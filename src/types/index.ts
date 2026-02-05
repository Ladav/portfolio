export interface Project {
    id: number;
    title: string;
    company: string;
    companyUrl: string | null;
    role: string;
    timeline: string;
    year: number;
    description: string;
    fullDescription: string;
    technologies: string[];
    achievements: string[];
    learnings: string;
    image: string;
    link?: string;
    isNDA: boolean;
}

export interface Skill {
    name: string;
    rating: number;
}

export interface Experience {
    id: number;
    title: string;
    company: string;
    companyUrl: string | null;
    period: string;
    location: string;
    description: string;
    highlights: string[];
}

export interface Education {
    degree: string;
    institution: string;
    year: string;
}

export interface Contact {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
}
