import type { Project } from '../types';

export const projects: Project[] = [
    {
        id: 1,
        title: "Fleet Risk Assessment",
        company: "SourceFuse Technologies",
        companyUrl: "https://www.sourcefuse.com",
        role: "Senior Software Engineer",
        timeline: "May 2025 - Present",
        year: 2025,
        description: "QHSE Risk Assessment Migration project focusing on modernizing and standardizing the risk assessment process by migrating from legacy PARIS 1.0 to PARIS 2.0.",
        fullDescription: "The QHSE Risk Assessment Migration project introduces structured risk assessment templates, role-based multi-level approval workflows, real-time notifications, dashboards, and secure data synchronization between systems. This initiative improves operational efficiency, compliance, traceability, and collaboration between vessel and office teams while ensuring a scalable and future-ready risk management framework.",
        technologies: ["ReactJS", "AWS Lambda", "Node.js", "PostgreSQL", "AWS Serverless"],
        achievements: [
            "Co-Architected backend infrastructure using AWS serverless architecture",
            "Implemented responsive React components and efficient Lambda functions",
            "Engineered complex data migration solution with 100% data integrity"
        ],
        learnings: "Deep expertise in AWS serverless patterns, complex data migration strategies, and building enterprise-grade approval workflows.",
        image: "/projects/fleet-risk.jpg",
        isNDA: true
    },
    {
        id: 2,
        title: "Fleet New Building",
        company: "SourceFuse Technologies",
        companyUrl: "https://www.sourcefuse.com",
        role: "Senior Software Engineer",
        timeline: "Apr 2025 - Jul 2025",
        year: 2025,
        description: "Comprehensive backend API for managing maritime vessel construction projects from project initiation to hull delivery.",
        fullDescription: "Developed a multi-tenant architecture for managing multiple shipyards with isolated databases, providing real-time tracking of vessel specifications, inspections, drawings, and quality control processes. The system supports the complete lifecycle of shipbuilding.",
        technologies: ["ReactJS", "Node.js", "TypeScript", "Sequelize", "PostgreSQL", "AWS", "Redis"],
        achievements: [
            "Built multi-tenant backend architecture with secure data isolation",
            "Implemented document management system with AWS S3 integration",
            "Reduced API response times by ~40% using Redis caching layer"
        ],
        learnings: "Multi-tenant architecture patterns, Redis caching strategies, and maritime industry domain knowledge.",
        image: "/projects/fleet-building.jpg",
        isNDA: true
    },
    {
        id: 3,
        title: "Fleet Owner Reporting",
        company: "SourceFuse Technologies",
        companyUrl: "https://www.sourcefuse.com",
        role: "Software Engineer → Senior Engineer",
        timeline: "Mar 2023 - Feb 2025",
        year: 2023,
        description: "Cutting-edge reporting module for Fleet Management Limited, automating financial transaction reporting and streamlining dispute resolution.",
        fullDescription: "Designed and implemented automated reporting workflows with commenting, email notifications, and human-in-the-loop manual processing. Built document upload/download functionality using S3 with pre-signed URLs and established robust report version management system.",
        technologies: ["ReactJS", "Node.js", "Loopback 4", "AWS", "PostgreSQL", "S3"],
        achievements: [
            "Automated PDF report generation reducing manual effort by 70%",
            "Built reporting ecosystem processing 5,000+ monthly document attachments",
            "Implemented version control system for seamless report tracking"
        ],
        learnings: "Enterprise reporting architecture, AWS Lambda for document processing, and building scalable notification systems.",
        image: "/projects/fleet-reporting.jpg",
        isNDA: true
    },
    {
        id: 4,
        title: "Good United",
        company: "SourceFuse Technologies",
        companyUrl: "https://www.sourcefuse.com",
        role: "Software Engineer",
        timeline: "Jan 2024 - Mar 2024",
        year: 2024,
        description: "High-scale conversational workflow engine for nonprofit fundraising campaigns across Facebook and Instagram.",
        fullDescription: "Built AWS Step Functions-based journey builder to replace ManyChat, supporting hundreds of thousands of concurrent users. Designed microservice for CRUD operations on Step Functions via API and engineered parser to convert journey configurations into Step Function definitions.",
        technologies: ["ReactJS", "Node.js", "Loopback 4", "AWS Step Functions", "TypeScript", "Snowflake DB", "DynamoDB"],
        achievements: [
            "Designed microservice for CRUD operations on Step Functions",
            "Engineered parser for journey configuration to Step Function conversion",
            "Integrated DynamoDB for logging and state management"
        ],
        learnings: "AWS Step Functions orchestration, chatbot architecture, and handling high-concurrency social platform integrations.",
        image: "/projects/good-united.jpg",
        link: "https://goodunited.io",
        isNDA: false
    },
    {
        id: 5,
        title: "E-Service Uttarakhand",
        company: "Codios Web Solutions",
        companyUrl: "https://codios.in",
        role: "Software Engineer",
        timeline: "Nov 2021 - Feb 2023",
        year: 2021,
        description: "Citizen-centric service delivery platform providing 300+ government services under one umbrella for Uttarakhand state.",
        fullDescription: "Built to address challenges faced by citizens to avail services on time. Pioneered configuration-driven form rendering system enabling dynamic service deployment without code changes, reducing new service integration time by 60% across 50+ government services.",
        technologies: ["ReactJS", "Node.js", "NestJS", "Express", "TypeScript", "MongoDB"],
        achievements: [
            "Configuration-driven system for 300+ government services",
            "Architected Node.js cluster handling 10,000+ daily users",
            "Served 100,000+ monthly visits with high availability"
        ],
        learnings: "Government-scale application architecture, configuration-driven development patterns, and high-traffic optimization.",
        image: "/projects/eservice.jpg",
        link: "https://eservices.uk.gov.in",
        isNDA: false
    },
    {
        id: 6,
        title: "MoRTH Secretary Dashboard",
        company: "Codios Web Solutions",
        companyUrl: "https://codios.in",
        role: "Software Engineer",
        timeline: "Jul 2020 - Sep 2022",
        year: 2020,
        description: "Integrated Dashboard for Ministry of Road Transport & Highways monitoring road and highway construction across India.",
        fullDescription: "Built for the Secretary of MoRTH, Government of India to collect and monitor construction-related data in one place for future planning and decision-making. Integrated data from multiple highway development organizations with advanced project management features.",
        technologies: ["ReactJS", "Node.js", "NestJS", "Tailwind CSS", "MongoDB"],
        achievements: [
            "Developed complete frontend using ReactJS and Tailwind CSS",
            "Built Kanban-style task manager and MS Project-like action plan system",
            "Integrated multiple third-party APIs for data aggregation"
        ],
        learnings: "Large-scale government project management, data visualization for infrastructure projects, and cross-department collaboration systems.",
        image: "/projects/morth.jpg",
        isNDA: true
    },
    {
        id: 7,
        title: "Toll Dashboard",
        company: "Codios Web Solutions",
        companyUrl: "https://codios.in",
        role: "Developer",
        timeline: "2020 - 2021",
        year: 2020,
        description: "Real-time toll collection monitoring system comparing daily collections with projections to identify defaulters.",
        fullDescription: "Dashboard where toll managers add daily collections, which are then compared with expected projections to point out defaulters and support decision making for road infrastructure finance.",
        technologies: ["TypeScript", "ReactJS", "NestJS", "PostgreSQL"],
        achievements: [
            "Built real-time monitoring with projection comparisons",
            "Automated defaulter detection system",
            "Enhanced decision-making for toll operations"
        ],
        learnings: "Financial dashboard development, real-time data visualization, and analytics-driven decision support systems.",
        image: "/projects/toll.jpg",
        isNDA: true
    },
    {
        id: 8,
        title: "BOCS Web & Mobile Application",
        company: "BOCS Contech Pvt Ltd",
        companyUrl: null,
        role: "Web Developer Intern",
        timeline: "Apr 2020 - Jul 2020",
        year: 2020,
        description: "Master dashboard for construction technology company with React JS and React Native mobile field application.",
        fullDescription: "Worked on building the BOCS web application dashboard and developed mobile counterparts of web client features in React Native for field workers.",
        technologies: ["React JS", "React Native"],
        achievements: [
            "Developed master dashboard with React JS",
            "Built mobile field application features in React Native"
        ],
        learnings: "Introduction to professional development workflows, React Native for cross-platform mobile development.",
        image: "/projects/bocs.jpg",
        isNDA: false
    }
];

export const getProjectsByYear = (): [string, Project[]][] => {
    const grouped: Record<number, Project[]> = {};
    projects.forEach(project => {
        if (!grouped[project.year]) {
            grouped[project.year] = [];
        }
        grouped[project.year].push(project);
    });
    return Object.entries(grouped)
        .map(([year, projects]): [string, Project[]] => [year, projects])
        .sort((a, b) => parseInt(b[0]) - parseInt(a[0]));
};
