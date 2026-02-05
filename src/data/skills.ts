import type { Skill, Experience, Education, Contact } from '../types';

export const skills: Skill[] = [
    { name: "React JS", rating: 5 },
    { name: "TypeScript", rating: 5 },
    { name: "Node.js", rating: 5 },
    { name: "JavaScript", rating: 5 },
    { name: "AWS Services", rating: 4 },
    { name: "PostgreSQL", rating: 4 },
    { name: "MongoDB", rating: 4 },
    { name: "React Query", rating: 4 },
    { name: "Redux", rating: 4 },
    { name: "NestJS", rating: 4 },
    { name: "Loopback 4", rating: 4 },
    { name: "Tailwind CSS", rating: 5 },
    { name: "React Native", rating: 3 },
    { name: "Docker", rating: 3 },
    { name: "Git", rating: 4 },
    { name: "Jenkins", rating: 3 }
];

export const technologies: string[] = [
    "React", "Node.js", "TypeScript", "AWS Lambda", "S3", "Step Functions",
    "DynamoDB", "PostgreSQL", "MongoDB", "Snowflake", "Docker", "Jenkins",
    "Tailwind CSS", "Vite", "Webpack", "NestJS", "Loopback 4", "Express",
    "React Native", "Redux", "React Query", "Sequelize", "Git", "Jira"
];

export const interests: string[] = [
    "AI Power User", "GitHub Copilot", "Claude", "Gemini",
    "Cloud Architecture", "Microservices", "Serverless",
    "Performance Optimization", "Clean Code"
];

export const experience: Experience[] = [
    {
        id: 1,
        title: "Senior Software Engineer",
        company: "SourceFuse Technologies",
        companyUrl: "https://www.sourcefuse.com",
        period: "Feb 2023 - Present",
        location: "Remote",
        description: "Architecting cloud-native serverless microservices using Node.js and AWS for enterprise clients. Leading AI-augmented development practices with GitHub Copilot and Claude.",
        highlights: [
            "Built high-scale workflow engine supporting 100K+ concurrent users",
            "Reduced manual processing time by 70% through automation",
            "Championed AI-augmented engineering practices"
        ]
    },
    {
        id: 2,
        title: "Software Engineer",
        company: "Codios Web Solutions",
        companyUrl: "https://codios.in",
        period: "Jul 2020 - Feb 2023",
        location: "India",
        description: "Full-stack development for government and enterprise clients. Built scalable applications handling 100,000+ monthly users.",
        highlights: [
            "Developed configuration-driven platform for 300+ government services",
            "Architected Node.js cluster handling 10,000+ daily users",
            "Built MoRTH dashboard for Ministry of Road Transport & Highways"
        ]
    },
    {
        id: 3,
        title: "Web Developer Intern",
        company: "BOCS Contech Pvt Ltd",
        companyUrl: null,
        period: "Apr 2020 - Jul 2020",
        location: "India",
        description: "Developed web dashboard and mobile application features for construction technology platform.",
        highlights: [
            "Built master dashboard with React JS",
            "Developed React Native mobile field application"
        ]
    }
];

export const education: Education[] = [
    {
        degree: "Master of Computer Application",
        institution: "CGC Landran, Mohali",
        year: "2019 - 2021"
    },
    {
        degree: "Bachelor of Computer Application",
        institution: "DAV College, Chandigarh",
        year: "2016 - 2019"
    }
];

export const contact: Contact = {
    email: "davinderladav@gmail.com",
    phone: "+91 7973806469",
    linkedin: "https://linkedin.com/in/davinder-saini",
    github: "https://github.com/davinder-singh"
};
