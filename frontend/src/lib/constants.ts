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
            "Next.js 16",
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
            "Google Gemini",
        ],
        position: 5,
    },
    {
        id: "development-tools",
        category: "Development Tools",
        items: [
            "Git",
            "GitHub",
            "Postman",
        ],
        position: 6,
    },
];

export const projects: Project[] = [
    {
        id: "sk-workspace",
        title: "SK Workspace",
        category: "AI-Powered Full-Stack SaaS Platform",
        description:
            "Developed a unified workspace integrating video automation, website diagnostics, business operations, exam preparation, and AI-powered workflows using modular Next.js 16 and React 19 applications.",
        date: "10/2026 – Present",
        tech: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "MongoDB",
            "REST APIs",
            "Google Gemini",
            "Tailwind CSS",
        ],
        highlights: [
            "Unified full-stack SaaS platform integrating video automation, B2E operations, and exam prep",
            "Modular architecture powered by Next.js 16, React 19, TypeScript, and MongoDB",
            "Google Gemini AI workflows, REST APIs, and Role-Based Access Control",
        ],
        workspaces: [
            {
                title: "Shorts Studio",
                subtitle: "YouTube Shorts Automation",
                description:
                    "Video automation platform featuring in-browser video splitting, AI-assisted SEO generation, Cloudinary storage, and multi-channel Google OAuth publishing.",
                tags: ["Video Splitting", "AI SEO", "Google OAuth"],
            },
            {
                title: "B2E Suite",
                subtitle: "5-Engine Business & Engineering Suite",
                description:
                    "Unified suite spanning Web Engine, Growth Engine, Audit Lab (50-parameter code scoring), Sales Engine CRM, and Support Engine AI widget.",
                tags: ["Web & Growth", "50-Param Audit", "CRM & Support"],
            },
            {
                title: "Exam Prep Engine",
                subtitle: "AI-Based Examination Platform",
                description:
                    "Interactive exam platform with timed assessments, previous-year questions (PYQs), automated scoring, progress analytics, and Gemini AI mentoring.",
                tags: ["Timed Simulator", "PYQs", "AI Mentor"],
            },
        ],
        live: "https://sk-control.onrender.com/",
        status: "Active",
        featured: true,
        position: 1,
    },
    {
        id: "shorts-studio",
        title: "Shorts Studio",
        category: "YouTube Shorts Automation",
        description:
            "Built a video automation platform featuring video splitting, AI-assisted SEO generation, Cloudinary storage, and multi-channel Google OAuth publishing with MongoDB-backed scheduling and publishing queues.",
        date: "2026",
        tech: [
            "Next.js 16",
            "TypeScript",
            "FFmpeg",
            "Cloudinary",
            "Google Gemini",
            "Google OAuth",
            "MongoDB",
            "REST APIs",
        ],
        highlights: [
            "In-browser video splitting, AI SEO generation, and Cloudinary media storage",
            "MongoDB-backed timezone scheduling, publishing queues, and multi-channel YouTube OAuth",
        ],
        live: "https://sk-control.onrender.com/shorts-studio",
        status: "Active",
        featured: false,
        position: 2,
    },
    {
        id: "exam-prep-engine",
        title: "Exam Prep Engine",
        category: "AI-Based Examination Platform",
        description:
            "Developed an interactive exam platform with timed assessments, previous-year questions (PYQs), automated scoring, and progress analytics backed by MongoDB APIs and Google Gemini AI mentoring.",
        date: "2026",
        tech: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "MongoDB",
            "REST APIs",
            "Google Gemini",
        ],
        highlights: [
            "Curated exams, Blueprints, PYQs, and timed exam Simulator with automated scoring",
            "Attempt review, Daily Prep workflows, progress analytics, and Gemini AI Mentor",
        ],
        live: "https://sk-control.onrender.com/quiz-engine",
        status: "Active",
        featured: false,
        position: 3,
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
