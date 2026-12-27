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
        id: "ai-automation",
        category: "AI & Automation",
        items: [
            "Workflow Automation",
            "Background Job Processing",
            "Data Processing",
            "Google Gemini",
        ],
        position: 5,
    },
    {
        id: "auth-security",
        category: "Authentication & Security",
        items: [
            "JWT Authentication",
            "Role-Based Access Control (RBAC)",
            "Google OAuth",
        ],
        position: 6,
    },
    {
        id: "development-tools",
        category: "Development Tools",
        items: [
            "Git",
            "GitHub",
            "Postman",
        ],
        position: 7,
    },
];

export const projects: Project[] = [
    {
        id: "sk-workspace",
        title: "SK Hub",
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
                    "Turn long videos into 9:16 vertical Shorts with custom hooks, Cloudinary rendering, MP4 downloads, and automated YouTube scheduling.",
                tags: ["Video Splitting", "AI SEO", "Google OAuth"],
            },
            {
                title: "Web Engine",
                subtitle: "Website Testing & Diagnostics",
                description:
                    "Audit page speed, SEO fundamentals, mobile responsiveness, and reliability with clear diagnostics and actionable fixes before launch.",
                tags: ["Speed & SEO", "Diagnostics", "QA Scans"],
            },
            {
                title: "Audit Engine",
                subtitle: "Security & Readiness Gate",
                description:
                    "Scan GitHub repos and ZIP archives for security vulnerabilities, performance bottlenecks, and release blockers with fix simulations and PR tools.",
                tags: ["SAST & Secrets", "Fix Simulation", "GitHub PR"],
            },
            {
                title: "Games",
                subtitle: "Couple Games & Chess",
                description:
                    "Play 9 live-synced Couple Games alongside Chess using one unified invite room across phones, tablets, and desktop.",
                tags: ["Live Sync", "AI Chess Bot", "Unified Room"],
            },
            {
                title: "Exam Prep Engine",
                subtitle: "AI-Based Examination Platform",
                description:
                    "Interactive exam platform with syllabus guides, 20-year PYQs, timed mock tests, automated scoring, analytics, and Gemini AI mentoring.",
                tags: ["Timed Simulator", "PYQs", "AI Mentor"],
            },
            {
                title: "Resume Engine",
                subtitle: "ATS Resume Tailor & Autofill",
                description:
                    "Tailor resumes to any job description with higher ATS match, balanced 1-page PDF exports, job tracking, and one-click Chrome autofill.",
                tags: ["ATS Match", "1-Page PDF", "Chrome Extension"],
            },
        ],
        live: "https://sk-hub.in/",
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
        live: "https://sk-hub.in/shorts-studio",
        status: "Active",
        featured: false,
        position: 2,
    },
    {
        id: "web-engine",
        title: "Web Engine",
        category: "Website Testing & Diagnostics",
        description:
            "Built an automated web diagnostics platform that scans websites for loading speed, SEO fundamentals, mobile responsiveness, and reliability with actionable reports and exportable QA summaries.",
        date: "2026",
        tech: ["Next.js 16", "TypeScript", "MongoDB", "Playwright", "REST APIs"],
        highlights: [
            "Multi-page crawling with speed, SEO, accessibility, and responsiveness checks",
            "Actionable diagnostics, burst resilience probing, and exportable QA reports",
        ],
        live: "https://sk-hub.in/web-engine",
        status: "Active",
        featured: false,
        position: 3,
    },
    {
        id: "audit-engine",
        title: "Audit Engine",
        category: "Security & Production Readiness",
        description:
            "Engineered a codebase auditing platform that scans GitHub repositories and ZIP archives for security vulnerabilities, performance issues, and release blockers with readiness scoring, fix simulations, and GitHub PR automation.",
        date: "2026",
        tech: ["Next.js 16", "TypeScript", "AST Analysis", "GitHub OAuth", "MongoDB"],
        highlights: [
            "Static security, auth guard, database, and performance scanning with evidence-backed findings",
            "Before/after readiness score simulation, AI fix prompts, and automated GitHub Pull Requests",
        ],
        live: "https://sk-hub.in/audit-lab",
        status: "Active",
        featured: false,
        position: 4,
    },
    {
        id: "games-hub",
        title: "Games",
        category: "Realtime Multiplayer Hub",
        description:
            "Created a unified multiplayer games hub combining 9 live-synced Couple Games and Chess with AI bot difficulty tiers and online matchmaking connected through a single shareable room link.",
        date: "2026",
        tech: ["Next.js 16", "TypeScript", "MongoDB", "Realtime Sync", "Chess Engine"],
        highlights: [
            "Single unified invite room supporting 2–4 players across Couple Games and Chess",
            "9 multilingual interactive games (EN, Hindi, Hinglish) plus AI Chess bot and puzzles",
        ],
        live: "https://sk-hub.in/games",
        status: "Active",
        featured: false,
        position: 5,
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
        live: "https://sk-hub.in/quiz-engine",
        status: "Active",
        featured: false,
        position: 6,
    },
    {
        id: "resume-engine",
        title: "Resume Engine",
        category: "ATS Resume Tailor & Chrome Extension",
        description:
            "Built an ATS-focused resume tailoring platform with PDF/text parsing, JD keyword matching, balanced 1-page PDF exports, job application tracking, and a companion Chrome extension for auto-scanning and 1-click form autofill.",
        date: "2026",
        tech: ["Next.js 16", "TypeScript", "Chrome Extension MV3", "MongoDB", "Google Gemini"],
        highlights: [
            "JD keyword alignment, relevance-ranked bullets, and faithful auto-fit 1-page PDF generation",
            "Companion Chrome side-panel extension with auto-refresh, last-job persistence, and autofill",
        ],
        live: "https://sk-hub.in/resume-tailor",
        status: "Active",
        featured: false,
        position: 7,
    },
];

export type CertificateCategory =
    | "Cloud, AI & Industry"
    | "Technical & Training"
    | "Competitions"
    | "Leadership & Events";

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
    orientation?: "landscape" | "portrait";
};

export const certificates: Certificate[] = [
    {
        id: "nokia-nfv-telco-cloud",
        title: "NFV and Telco Cloud (TG01176-W-0001)",
        issuer: "Nokia Solutions and Networks",
        date: "Jun 2026",
        issuedAt: "2026-06-08",
        category: "Cloud, AI & Industry",
        badge: "Nokia",
        description: "Completed Nokia People Office certification on Network Functions Virtualization (NFV) and Telco Cloud.",
        image: "/images/certificates/nokia-nfv-telco-cloud.png",
        orientation: "landscape",
    },
    {
        id: "nokia-virtualization",
        title: "Virtualization (TG01174-W-0001)",
        issuer: "Nokia Solutions and Networks",
        date: "Jun 2026",
        issuedAt: "2026-06-08",
        category: "Cloud, AI & Industry",
        badge: "Nokia",
        description: "Completed Nokia certification covering virtualization infrastructure and telecom cloud concepts.",
        image: "/images/certificates/nokia-virtualization.png",
        orientation: "landscape",
    },
    {
        id: "nokia-intro-ai",
        title: "Introduction to Artificial Intelligence (TGAABUD-W-1806)",
        issuer: "Nokia Solutions and Networks",
        date: "Jun 2026",
        issuedAt: "2026-06-06",
        category: "Cloud, AI & Industry",
        badge: "Nokia",
        description: "Completed Nokia People Office certification on Artificial Intelligence fundamentals.",
        image: "/images/certificates/nokia-intro-ai.png",
        orientation: "landscape",
    },
    {
        id: "nokia-cloud-computing",
        title: "Cloud Computing (TG01175-W-0001)",
        issuer: "Nokia Solutions and Networks",
        date: "Jun 2026",
        issuedAt: "2026-06-05",
        category: "Cloud, AI & Industry",
        badge: "Nokia",
        description: "Completed Nokia certification covering cloud computing architecture and services.",
        image: "/images/certificates/nokia-cloud-computing.png",
        orientation: "landscape",
    },
    {
        id: "nptel-machine-learning",
        title: "Machine Learning, ML (NPTEL25CS50S442200656)",
        issuer: "NPTEL · IIT Madras (MoE, Govt. of India)",
        date: "Jan – Mar 2025",
        issuedAt: "2025-03-31",
        category: "Cloud, AI & Industry",
        badge: "NPTEL",
        description: "Completed 8-week NPTEL Online Certification in Machine Learning from IIT Madras.",
        image: "/images/certificates/nptel-machine-learning.png",
        orientation: "landscape",
    },
    {
        id: "aws-academy-cloud-foundations",
        title: "AWS Academy Graduate — Cloud Foundations",
        issuer: "AWS Academy",
        date: "May 2023",
        issuedAt: "2023-05-18",
        category: "Cloud, AI & Industry",
        badge: "AWS",
        description: "Completed 20-hour AWS Academy Cloud Foundations training with verified Credly digital badge.",
        image: "/images/certificates/aws-academy-cloud-foundations.png",
        orientation: "landscape",
    },
    {
        id: "cisco-cybersecurity-essentials",
        title: "Cybersecurity Essentials",
        issuer: "Cisco Networking Academy",
        date: "Dec 2022",
        issuedAt: "2022-12-11",
        category: "Cloud, AI & Industry",
        badge: "Cisco",
        description: "Completed Cisco Networking Academy Cybersecurity Essentials covering security principles, threat defense, and compliance.",
        image: "/images/certificates/cisco-cybersecurity-essentials.png",
        orientation: "landscape",
    },
    {
        id: "infosys-html",
        title: "Web Fundamentals: Web Development with HTML",
        issuer: "Infosys Springboard",
        date: "Nov 2023",
        issuedAt: "2023-11-07",
        category: "Cloud, AI & Industry",
        badge: "Infosys",
        description: "Course completion certificate in Web Fundamentals with HTML from Infosys Springboard.",
        image: "/images/certificates/infosys-html.png",
        orientation: "landscape",
    },
    {
        id: "infosys-css",
        title: "Web Fundamentals: Cascading Style Sheets for Web Pages",
        issuer: "Infosys Springboard",
        date: "Nov 2023",
        issuedAt: "2023-11-07",
        category: "Cloud, AI & Industry",
        badge: "Infosys",
        description: "Course completion certificate in CSS web styling from Infosys Springboard.",
        image: "/images/certificates/infosys-css.png",
        orientation: "landscape",
    },
    {
        id: "gdsc-tensorflow-ml",
        title: "ML Study Jams with TensorFlow (202322/05-15)",
        issuer: "Google Developer Student Clubs, CEC",
        date: "Apr 2023",
        issuedAt: "2023-04-12",
        category: "Technical & Training",
        badge: "GDSC",
        description: "Participated in ML Study Jams with TensorFlow organized by Google Developer Student Clubs, CEC.",
        image: "/images/certificates/gdsc-tensorflow-ml.png",
        orientation: "landscape",
    },
    {
        id: "gdsc-flutter-forward",
        title: "Flutter Forward Extended (202322/02-33)",
        issuer: "Google Developer Student Clubs, CEC",
        date: "Feb 2023",
        issuedAt: "2023-02-22",
        category: "Technical & Training",
        badge: "GDSC",
        description: "Participated in Flutter Forward Extended — Introduction to Flutter organized by GDSC CEC.",
        image: "/images/certificates/gdsc-flutter-forward.png",
        orientation: "landscape",
    },
    {
        id: "internship-studio-cit-2024",
        title: "Common Internship Test (CIT-P-365528)",
        issuer: "Internship Studio",
        date: "Apr 2024",
        issuedAt: "2024-04-17",
        category: "Competitions",
        badge: "Assessment",
        description: "Participated in the Common Internship Test (Certificate No: CIT-P-365528).",
        image: "/images/certificates/internship-studio-cit-2024.png",
        orientation: "landscape",
    },
    {
        id: "clap-to-code-2k24",
        title: "Clap to Code 2K24 Contest",
        issuer: "Phoenix Club, CEC CGC Landran",
        date: "Jan 2024",
        issuedAt: "2024-01-23",
        category: "Competitions",
        badge: "Coding",
        description: "Participated in the Clap to Code 2K24 Contest organized by Phoenix Club.",
        image: "/images/certificates/clap-to-code-2k24.png",
        orientation: "landscape",
    },
    {
        id: "sih-2023-indomitables",
        title: "Smart India Hackathon Internal — Team Indomitables",
        issuer: "CEC CGC Landran (SIH 2023)",
        date: "Sep 2023",
        issuedAt: "2023-09-20",
        category: "Competitions",
        badge: "SIH 2023",
        description: "Internal Hackathon participation certificate (Cert. No: CEC/SIH/2023/2659).",
        image: "/images/certificates/sih-2023-indomitables.png",
        orientation: "landscape",
    },
    {
        id: "sih-2023-kisaan-mitra",
        title: "Smart India Hackathon Internal — Team Kisaan Mitra",
        issuer: "CEC CGC Landran (SIH 2023)",
        date: "Sep 2023",
        issuedAt: "2023-09-20",
        category: "Competitions",
        badge: "SIH 2023",
        description: "Internal Hackathon participation certificate (Cert. No: CEC/SIH/2023/2994).",
        image: "/images/certificates/sih-2023-kisaan-mitra.png",
        orientation: "landscape",
    },
    {
        id: "sih-2023-tech-titans",
        title: "Smart India Hackathon Internal — Team Tech Titans",
        issuer: "CEC CGC Landran (SIH 2023)",
        date: "Sep 2023",
        issuedAt: "2023-09-20",
        category: "Competitions",
        badge: "SIH 2023",
        description: "Internal Hackathon participation certificate (Cert. No: CEC/SIH/2023/2303).",
        image: "/images/certificates/sih-2023-tech-titans.png",
        orientation: "landscape",
    },
    {
        id: "decode-o-bytes-2023",
        title: "Decode-O-Bytes — Tech Roadies Club",
        issuer: "CEC CGC Landran (Dept. of IT & IIC)",
        date: "Aug 2023",
        issuedAt: "2023-08-23",
        category: "Competitions",
        badge: "Tech Event",
        description: "Participated in Decode-O-Bytes organized by Department of Information Technology & IIC.",
        image: "/images/certificates/decode-o-bytes-2023.png",
        orientation: "landscape",
    },
    {
        id: "code-jam-2023",
        title: "Code-Jam — The Excelsior Club",
        issuer: "CEC CGC Landran (Applied Sciences)",
        date: "Apr 2023",
        issuedAt: "2023-04-20",
        category: "Competitions",
        badge: "Coding",
        description: "Participated in the Code-Jam coding event organized by The Excelsior Club.",
        image: "/images/certificates/code-jam-2023.jpg",
        orientation: "landscape",
    },
    {
        id: "curiousjr-blockly-2022",
        title: "Blockly Coding Competition — The Section Problem",
        issuer: "CuriousJr & E-Cell IIT (BHU)",
        date: "May 2022",
        issuedAt: "2022-05-01",
        category: "Competitions",
        badge: "IIT BHU",
        description: "Participated in the Blockly coding competition in association with E-Cell IIT (BHU) (ID: 305346D2AA).",
        image: "/images/certificates/curiousjr-blockly-2022.jpg",
        orientation: "portrait",
    },
    {
        id: "curiousjr-computer-basics-2022",
        title: "Computer Basics Course Completion",
        issuer: "CuriousJr",
        date: "Apr 2022",
        issuedAt: "2022-04-28",
        category: "Technical & Training",
        badge: "Course",
        description: "Completed the Computer Basics course from CuriousJr (ID: 299177DE00).",
        image: "/images/certificates/curiousjr-computer-basics-2022.jpg",
        orientation: "portrait",
    },
    {
        id: "curiousjr-javascript-2022",
        title: "JavaScript Competition — The Line Point Challenge",
        issuer: "CuriousJr & E-Cell IIT (BHU)",
        date: "Apr 2022",
        issuedAt: "2022-04-04",
        category: "Competitions",
        badge: "JavaScript",
        description: "Participated in the JavaScript coding competition in association with E-Cell IIT (BHU) (ID: 2679152D77).",
        image: "/images/certificates/curiousjr-javascript-2022.jpg",
        orientation: "portrait",
    },
    {
        id: "curiousjr-block-coding-2022",
        title: "Block Coding Course Completion",
        issuer: "CuriousJr",
        date: "Mar 2022",
        issuedAt: "2022-03-25",
        category: "Technical & Training",
        badge: "Course",
        description: "Completed the Block Coding course from CuriousJr (ID: 252366FE7B).",
        image: "/images/certificates/curiousjr-block-coding-2022.jpg",
        orientation: "portrait",
    },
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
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
        orientation: "landscape",
    },
];
