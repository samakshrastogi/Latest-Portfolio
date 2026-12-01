export type WorkspaceItem = {
    title: string;
    subtitle: string;
    description: string;
    tags?: string[];
};

export type Project = {
    id: string;
    title: string;
    description: string;
    date: string;
    tech: string[];
    live?: string;
    github?: string;
    image?: string;
    status?: string;
    refreshPreview?: boolean;
    position?: number;
    category?: string;
    highlights?: string[];
    workspaces?: WorkspaceItem[];
    featured?: boolean;
};

export type SkillGroup = {
    id: string;
    category: string;
    items: string[];
    position?: number;
};

// Replace these arrays with your own portfolio data when ready.
export const skills: SkillGroup[] = [
    {
        id: "programming-languages",
        category: "Programming Languages",
        items: [
            "Python",
            "TypeScript",
            "JavaScript",
            "SQL",
        ],
        position: 1,
    },
    {
        id: "backend-apis",
        category: "Backend & APIs",
        items: [
            "Django",
            "Django REST Framework (DRF)",
            "Node.js",
            "Express.js",
            "RESTful APIs",
        ],
        position: 2,
    },
    {
        id: "databases-caching",
        category: "Databases & Caching",
        items: [
            "MongoDB",
            "Redis",
            "SQLite",
        ],
        position: 3,
    },
    {
        id: "frontend-technologies",
        category: "Frontend Technologies",
        items: [
            "React.js",
            "Vite",
            "Tailwind CSS",
            "HTML5",
            "CSS3",
        ],
        position: 4,
    },
    {
        id: "engineering-automation",
        category: "Engineering & Automation",
        items: [
            "Workflow Automation",
            "Background Job Processing",
            "Data Processing",
            "JWT Authentication",
            "Role-Based Access Control (RBAC)",
            "Google OAuth",
        ],
        position: 5,
    },
];

export const projects: Project[] = [
    {
        id: "sk-control",
        title: "SK Control",
        category: "AI Agent Orchestration & Automation Platform",
        description:
            "Designed and developed a centralized web platform for managing and orchestrating three specialized AI-powered workspaces, focused on content automation, website diagnostics, and digital marketing.",
        date: "11/2026 – Present",
        tech: [
            "Python",
            "TypeScript",
            "React.js",
            "Node.js",
            "Django REST Framework",
            "MongoDB",
            "Redis",
            "AI Agent Workflows",
            "Workflow Automation",
        ],
        highlights: [
            "Centralized web platform for AI agent orchestration & automation",
            "Three integrated workspaces: Shorts Studio, Web Engine & Growth Engine",
            "Automated background processing, diagnostics, and campaign generation workflows",
        ],
        workspaces: [
            {
                title: "Shorts Studio",
                subtitle: "AI Video Generation",
                description:
                    "Developing AI-assisted video processing workflows to convert long-form videos into short clips using intelligent highlight identification and smart framing.",
                tags: ["Highlight Identification", "Smart Framing", "Video Workflows"],
            },
            {
                title: "Web Engine",
                subtitle: "Website Testing & Diagnostics",
                description:
                    "Building automated website analysis workflows to evaluate performance, cross-device responsiveness, and user experience.",
                tags: ["Automated Diagnostics", "Responsiveness", "UX Analysis"],
            },
            {
                title: "Growth Engine",
                subtitle: "AI Marketing & Campaigns",
                description:
                    "Developing AI-powered workflows for marketing campaign creation, persuasive content generation, and customer acquisition strategies.",
                tags: ["Campaign Creation", "Content Generation", "Acquisition Strategies"],
            },
        ],
        image: "/images/sk-control-preview.png",
        live: "https://sk-control.onrender.com/",
        status: "Active",
        featured: true,
        position: 1,
    },
];

export type CertificateCategory = "Technical & Training" | "Competitions" | "Leadership & Events";

export type Certificate = {
    id: string;
    title: string;
    issuer: string;
    date: string;
    issuedAt: string;
    category: CertificateCategory;
    description: string;
    image: string;
    badge?: string;
};

export const certificates: Certificate[] = [
    {
        id: "tachathon-2k25",
        title: "TACHATHON 2K25 Hackathon",
        issuer: "CGC Landran (Dept. of Training)",
        date: "Mar 2025",
        issuedAt: "2025-03-24",
        category: "Competitions",
        badge: "Hackathon",
        description: "Certificate of Appreciation for contributing to the Inter-departmental Hackathon Event.",
        image: "/images/certificates/tachathon-2k25.jpeg",
    },
    {
        id: "career-sprint-2k24",
        title: "Career Sprint — Placement Challenge 2K24",
        issuer: "CGC Landran (Dept. of Training)",
        date: "Sep 2024",
        issuedAt: "2024-09-26",
        category: "Competitions",
        badge: "Appreciation",
        description: "Recognized for outstanding contribution in the Inter-Departmental Placement Challenge.",
        image: "/images/certificates/career-sprint-2k24.jpeg",
    },
    {
        id: "thinknext-mern-stack",
        title: "MERN Stack Industrial Training",
        issuer: "ThinkNEXT Technologies Pvt. Ltd.",
        date: "May – Jul 2024",
        issuedAt: "2024-07-12",
        category: "Technical & Training",
        badge: "Grade A",
        description: "Completed 6-week Industrial Training Program in MERN Stack (Certificate ID: 116181).",
        image: "/images/certificates/thinknext-mern-stack.jpeg",
    },
    {
        id: "alfaaz-2k24",
        title: "ALFAAZ 2K24",
        issuer: "Flaming Desire Club, CEC CGC Landran",
        date: "Mar 2024",
        issuedAt: "2024-03-19",
        category: "Leadership & Events",
        badge: "Participation",
        description: "Certificate of Participation in ALFAAZ 2K24 organized by Flaming Desire Club.",
        image: "/images/certificates/alfaaz-2k24.jpeg",
    },
    {
        id: "gd-talkathon-2024",
        title: "GD-TALKATHON 2024",
        issuer: "CGC Landran (Dept. of Training)",
        date: "Feb 2024",
        issuedAt: "2024-02-29",
        category: "Competitions",
        badge: "Appreciation",
        description: "Certificate of Appreciation for contribution to the Inter-departmental Group Discussion Talkathon.",
        image: "/images/certificates/gd-talkathon-2024.jpeg",
    },
    {
        id: "literature-fest-coordination-2024",
        title: "Literature Festival — Coordination",
        issuer: "CGC Landran & The Great Indian Book Tour",
        date: "Feb 2024",
        issuedAt: "2024-02-09",
        category: "Leadership & Events",
        badge: "Coordinator",
        description: "Certificate of Coordination for organizing and supporting the Literature Festival.",
        image: "/images/certificates/literature-fest-coordination-2024.jpeg",
    },
    {
        id: "literature-workshop-poet-writing-2024",
        title: "Literature Workshop — Poet Writing",
        issuer: "CGC Landran & The Great Indian Book Tour",
        date: "Feb 2024",
        issuedAt: "2024-02-08",
        category: "Leadership & Events",
        badge: "Workshop",
        description: "Certificate of Participation for attending the Poet Writing literature workshop.",
        image: "/images/certificates/literature-workshop-poet-writing-2024.jpeg",
    },
    {
        id: "parivartan-2k23",
        title: "PARIVARTAN 2K23 — National Techno Cultural Fest",
        issuer: "Chandigarh Group of Colleges, Landran",
        date: "2023",
        issuedAt: "2023-11-01",
        category: "Leadership & Events",
        badge: "Organizer",
        description: "Certificate of Appreciation for helping organize the National Techno Cultural Fest.",
        image: "/images/certificates/parivartan-2k23.jpeg",
    },
    {
        id: "gd-everest-2k23",
        title: "GD EVEREST — I am the One 2K23",
        issuer: "CGC Landran (Dept. of Training)",
        date: "Oct 2023",
        issuedAt: "2023-10-13",
        category: "Competitions",
        badge: "Appreciation",
        description: "Certificate of Appreciation for contribution in the Inter-departmental Group Discussion Competition.",
        image: "/images/certificates/gd-everest-2k23.jpeg",
    },
    {
        id: "national-science-day-2k23",
        title: "National Science Day 2K23 — BEE Project",
        issuer: "CEC CGC Landran (Dept. of Student Welfare)",
        date: "Feb 2023",
        issuedAt: "2023-02-28",
        category: "Technical & Training",
        badge: "Project",
        description: "Participated in the Applied Sciences – BEE Project competition on National Science Day.",
        image: "/images/certificates/national-science-day-2k23.jpeg",
    },
];
