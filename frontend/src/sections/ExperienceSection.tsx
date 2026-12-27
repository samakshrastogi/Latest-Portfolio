import { useState } from "react";
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";
import {
    FaBell,
    FaNetworkWired,
    FaVideo,
} from "react-icons/fa";

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
};

const experienceProjects = [
    {
        icon: <FaVideo />,
        title: "NIVR",
        subtitle: "Nokia Inventory Video Repository",
        phase: "01",
        date: "Nov 2025 - Mar 2026",
        description:
            "Internal Django-based video repository for network infrastructure learning content, with browsing, search, playback, uploads, playlists, feedback, and user engagement tracking. It includes admin workflows for content moderation, category management, analytics, audit history, notifications, and superuser approval governance.",
        tags: ["Video repository", "Playback", "Playlists", "Admin governance"],
        tech: [
            "Python",
            "Django",
            "SQLite",
            "Django templates",
            "Vanilla JavaScript",
            "CSS",
            "S3/storage integrations",
            "OpenCV/Pillow",
            "spaCy",
            "sentence-transformers",
            "faster-whisper",
            "PyTorch",
            "ffmpeg",
        ],
    },
    {
        icon: <FaNetworkWired />,
        title: "STSI",
        subtitle: "Simplified Technical Support Interface",
        phase: "02",
        date: "Apr 2026 - May 2026",
        description:
            "Django-based Nokia support portal for optical and network operations workflows, centralizing health checks, log collection, RCA, alarm troubleshooting, node information, report analysis, offline utilities, knowledge repositories, schedulers, and admin-managed access workflows.",
        tags: ["Operations", "RCA", "Schedulers", "Knowledge base"],
        tech: [
            "Python",
            "Django 4.2",
            "Django REST Framework",
            "SQLite",
            "Django templates",
            "HTML",
            "CSS",
            "JavaScript",
            "Bootstrap",
            "Pandas",
            "NumPy",
            "OpenPyXL",
            "Plotly",
            "Matplotlib",
            "Paramiko/AsyncSSH",
            "Celery",
            "APScheduler",
            "Gunicorn",
            "WhiteNoise",
        ],
    },
    {
        icon: <FaBell />,
        title: "TSHID",
        subtitle: "Hot Issues Dashboard",
        phase: "03",
        date: "Jun 2026",
        description:
            "Django-based web application for tracking, managing, and reporting critical customer and product issues, including issue registration, comments, status and severity tracking, approvals, roles, email notifications, exports, dashboards, analytics, REST APIs, admin tools, and Nokia-branded templates.",
        tags: ["Issue tracking", "Approvals", "Email alerts", "Reports"],
        tech: [
            "Python",
            "Django 4.2",
            "Django REST Framework",
            "SQLite",
            "Django templates",
            "HTML",
            "CSS",
            "JavaScript",
            "Bootstrap",
            "Pandas",
            "NumPy",
            "OpenPyXL",
            "Plotly",
            "Matplotlib",
            "Paramiko/AsyncSSH",
            "Celery",
            "APScheduler",
            "Gunicorn",
            "WhiteNoise",
        ],
    },
];

const INITIAL_TECH_VISIBLE = 8;

export default function ExperienceSection() {
    const [expandedTech, setExpandedTech] = useState<Record<string, boolean>>({});

    const toggleTech = (title: string) => {
        setExpandedTech((prev) => ({ ...prev, [title]: !prev[title] }));
    };

    return (
        <SectionWrapper id="experience" variant="default">
            <SectionHeader
                eyebrow="Career"
                icon={<BriefcaseBusiness size={13} />}
                title="Experience"
                subtitle="Production engineering for internal tools used by real teams."
                className="mb-8 sm:mb-14"
            />

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group relative w-full overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/25 via-purple-500/15 to-white/[0.05] p-px"
            >
                <div className="absolute inset-0 bg-indigo-500/10 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

                <div className="relative rounded-3xl bg-white/80 p-3.5 backdrop-blur-xl sm:p-8 md:p-10">
                    <div className="absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-indigo-400/70 via-indigo-400/20 to-transparent sm:block" />

                    <div className="relative sm:pl-8">
                        <span className="absolute left-[-37px] top-1 hidden h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(129,140,248,0.8)] sm:block" />

                        <div className="mb-3 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-700 sm:text-xs sm:tracking-[0.24em]">
                                    Professional Experience
                                </p>
                                <h3 className="max-w-xl text-lg font-semibold leading-tight text-slate-950 min-[380px]:text-xl sm:text-3xl">
                                    Nokia Solutions and Networks India Pvt. Ltd.
                                </h3>
                                <p className="mt-1 text-sm font-medium text-indigo-700 sm:text-base">
                                    Software Engineering Intern · Gurugram, India
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] sm:mt-3 sm:gap-2 sm:text-xs">
                                    <span className="rounded-full border border-slate-900/10 bg-white/80 px-2.5 py-1 text-slate-600 sm:px-3">
                                        08/2025 – 06/2026 (11 Months)
                                    </span>
                                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-emerald-700 sm:px-3">
                                        Enterprise Platforms
                                    </span>
                                    <span className="w-fit rounded-full border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 font-medium text-indigo-700 sm:hidden">
                                        Internship
                                    </span>
                                </div>
                            </div>

                            <span className="hidden w-fit rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-700 sm:inline-flex">
                                Software Engineering Intern
                            </span>
                        </div>

                        {/* ENTERPRISE IMPACT BULLETS */}
                        <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
                            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
                                Enterprise Scope & Core Responsibilities
                            </p>
                            <ul className="grid gap-2.5 sm:grid-cols-2">
                                <li className="flex items-start gap-2 text-xs leading-5 text-slate-700">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                                    <span>Developed Python and Django REST Framework (DRF) backend services and REST APIs supporting network operations, issue management, and media management.</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs leading-5 text-slate-700">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                                    <span>Implemented secure authentication, Role-Based Access Control (RBAC), approval workflows, and automated notifications to support controlled access.</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs leading-5 text-slate-700">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                                    <span>Built data-processing workflows, analytics dashboards, and reporting modules to improve operational visibility, issue tracking, and internal productivity.</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs leading-5 text-slate-700">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                                    <span>Contributed to enterprise application architecture and backend integration across internal support and operational systems.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="relative mb-5 space-y-4 sm:mb-7 sm:space-y-5">
                            <div className="absolute left-5 top-5 hidden h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-indigo-400/70 via-indigo-400/25 to-transparent sm:block" />

                            {experienceProjects.map((project, index) => (
                                <motion.div
                                    key={project.title}
                                    variants={fadeUp}
                                    whileHover={{ y: -4 }}
                                    className="relative flex flex-col gap-3 sm:flex-row sm:gap-5"
                                >
                                    <div className="flex shrink-0 items-center gap-3 sm:w-24 sm:flex-col sm:items-start">
                                        <span className="grid h-10 w-10 place-items-center rounded-full border border-indigo-300/40 bg-indigo-500 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.55)]">
                                            {project.phase}
                                        </span>
                                        {index < experienceProjects.length - 1 && (
                                            <span className="h-px flex-1 bg-indigo-400/25 sm:hidden" />
                                        )}
                                    </div>

                                    <div className="gsap-card flex flex-1 flex-col rounded-2xl border border-slate-900/10 bg-white/80 p-4 transition duration-300 hover:border-indigo-400/30 hover:bg-white/85 sm:p-5">
                                        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                            <div className="flex min-w-0 items-start gap-3">
                                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-50 text-indigo-700">
                                                    {project.icon}
                                                </span>
                                                <div className="min-w-0">
                                                    <h4 className="text-base font-semibold text-slate-950 sm:text-xl">
                                                        {project.title}
                                                    </h4>
                                                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-indigo-700">
                                                        {project.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                <span className="w-fit rounded-full border border-slate-900/10 bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                                                    Project {project.phase}
                                                </span>
                                                <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                                                    {project.date}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="mb-4 text-xs leading-relaxed text-slate-600 min-[380px]:text-sm sm:text-[15px]">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-md border border-slate-900/10 bg-white/80 px-2 py-1 text-[11px] font-medium text-slate-700"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-4 border-t border-slate-900/10 pt-3">
                                            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                                                Tech used
                                            </p>
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {(expandedTech[project.title]
                                                    ? project.tech
                                                    : project.tech.slice(0, INITIAL_TECH_VISIBLE)
                                                ).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded border border-indigo-400/15 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.tech.length > INITIAL_TECH_VISIBLE && (
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleTech(project.title)}
                                                        className="rounded border border-slate-900/10 bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                                                    >
                                                        {expandedTech[project.title]
                                                            ? "Show less"
                                                            : `+${project.tech.length - INITIAL_TECH_VISIBLE} more`}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </div>
            </motion.div>

            {/* EDUCATION CARD */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-8 group relative w-full overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/25 via-purple-500/15 to-white/[0.05] p-px"
            >
                <div className="relative rounded-3xl bg-white/80 p-5 backdrop-blur-xl sm:p-7">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-700 sm:text-xs">
                                Education
                            </p>
                            <h3 className="mt-1 text-lg font-bold text-slate-950 sm:text-2xl">
                                Bachelor of Technology in Information Technology
                            </h3>
                            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                                Chandigarh Engineering College, CGC Landran · Punjab, India
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                                08/2022 – 06/2026
                            </span>
                            <span className="rounded-full border border-emerald-400/30 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                CGPA: 8.04 / 10
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
