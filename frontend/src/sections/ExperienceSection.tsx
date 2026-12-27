import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2, GraduationCap } from "lucide-react";
import { FaBell, FaNetworkWired, FaVideo } from "react-icons/fa";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

const experienceProjects = [
    {
        icon: <FaVideo />,
        title: "NIVR",
        subtitle: "Nokia Inventory Video Repository",
        phase: "01",
        date: "Nov 2025 – Mar 2026",
        duration: "5 mos",
        widthPct: "62%",
        barColor: "bg-[#124191]",
        summary:
            "Internal Django video learning platform for network infrastructure teams with governed uploads and engagement analytics.",
        bullets: [
            "Built browsing, search, playback, uploads, playlists, and user engagement tracking end-to-end.",
            "Engineered admin moderation, category governance, audit history, notifications & superuser approvals.",
            "Integrated media processing pipelines (OpenCV/Pillow, ffmpeg, faster-whisper) and semantic search (spaCy / embeddings).",
        ],
        tags: ["Video repository", "Playlists", "Admin governance", "Semantic search"],
        tech: [
            "Python",
            "Django",
            "SQLite",
            "JavaScript",
            "CSS",
            "S3 Storage",
            "OpenCV / Pillow",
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
        date: "Apr 2026 – May 2026",
        duration: "2 mos",
        widthPct: "25%",
        barColor: "bg-indigo-600",
        summary:
            "Centralized Nokia optical & network operations portal automating diagnostics, RCA, log collection, and reporting.",
        bullets: [
            "Unified health checks, log collection, alarm troubleshooting, node info, and RCA workflows in one portal.",
            "Built automated schedulers, offline utilities, knowledge repositories, and admin-managed access controls.",
            "Delivered data-processing & analytics views using Pandas, NumPy, OpenPyXL, Plotly & Matplotlib.",
        ],
        tags: ["Network Ops", "RCA", "Schedulers", "Knowledge base"],
        tech: [
            "Python",
            "Django 4.2",
            "DRF",
            "SQLite",
            "Bootstrap",
            "Pandas",
            "NumPy",
            "OpenPyXL",
            "Plotly",
            "Matplotlib",
            "Paramiko / AsyncSSH",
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
        duration: "1 mo",
        widthPct: "13%",
        barColor: "bg-cyan-600",
        summary:
            "Critical customer & product issue tracker with RBAC approvals, email escalations, exports, and executive dashboards.",
        bullets: [
            "Implemented issue registration, severity/status workflows, threaded comments, and multi-stage approval gates.",
            "Built role-based access (RBAC), automated email alerts, REST APIs, and Nokia-branded reporting exports.",
            "Created executive visibility dashboards tracking critical issue trends and SLA turnaround.",
        ],
        tags: ["Issue tracking", "RBAC Approvals", "Email alerts", "Reports"],
        tech: [
            "Python",
            "Django 4.2",
            "DRF",
            "SQLite",
            "Bootstrap",
            "Pandas",
            "NumPy",
            "OpenPyXL",
            "Plotly",
            "Matplotlib",
            "Celery",
            "APScheduler",
            "Gunicorn",
            "WhiteNoise",
        ],
    },
];

const INITIAL_TECH_VISIBLE = 8;

export default function ExperienceSection() {
    const [activeIdx, setActiveIdx] = useState(0);
    const [showAllTech, setShowAllTech] = useState(false);

    const active = experienceProjects[activeIdx] ?? experienceProjects[0];

    const handleSelectProject = (index: number) => {
        setActiveIdx(index);
        setShowAllTech(false);
    };

    const visibleTech = showAllTech ? active.tech : active.tech.slice(0, INITIAL_TECH_VISIBLE);

    return (
        <SectionWrapper id="experience" variant="default">
            <SectionHeader
                eyebrow="Career"
                icon={<BriefcaseBusiness size={13} />}
                title="Experience"
                subtitle="Production engineering for internal tools used by real teams."
                className="mb-6 sm:mb-8"
            />

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative w-full overflow-hidden rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 md:p-7"
            >
                {/* TOP COMPANY HEADER WITH NOKIA MONOGRAM */}
                <div className="flex flex-col gap-4 border-b border-slate-900/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-3.5 sm:items-center">
                        <div className="flex h-12 shrink-0 items-center justify-center rounded-xl bg-[#124191] px-3.5 text-sm font-black tracking-[0.18em] text-white shadow-md sm:h-14 sm:px-4">
                            NOKIA
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-base font-black leading-snug text-slate-950 sm:text-xl">
                                Nokia Solutions and Networks India Pvt. Ltd.
                            </h3>
                            <p className="mt-0.5 text-xs font-bold text-indigo-700 sm:text-sm">
                                Software Engineering Intern · Gurugram, India
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-bold">
                                <span className="rounded-full border border-slate-900/10 bg-slate-50 px-2.5 py-0.5 text-slate-600">
                                    08/2025 – 06/2026 (11 Months)
                                </span>
                                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-emerald-700">
                                    Enterprise Platforms
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* COMPACT IMPACT STRIP */}
                    <div className="grid grid-cols-3 gap-2 lg:w-[340px]">
                        {[
                            { value: "11 Mos", label: "Internship" },
                            { value: "3 Apps", label: "Shipped" },
                            { value: "DRF & RBAC", label: "Core Stack" },
                        ].map((m) => (
                            <div
                                key={m.label}
                                className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 px-2 py-2 text-center"
                            >
                                <p className="text-xs font-black text-indigo-700 sm:text-sm">{m.value}</p>
                                <p className="text-[9.5px] font-semibold text-slate-500">{m.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* HORIZONTAL DURATION TIMELINE BAR */}
                <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        <span>Project Timeline (Nov 2025 → Jun 2026)</span>
                        <span>Click any segment to inspect</span>
                    </div>
                    <div className="flex h-2.5 w-full gap-1 overflow-hidden rounded-full bg-slate-100 p-0.5">
                        {experienceProjects.map((p, idx) => (
                            <button
                                type="button"
                                key={p.title}
                                onClick={() => handleSelectProject(idx)}
                                title={`${p.title} (${p.duration})`}
                                style={{ width: p.widthPct }}
                                className={`h-full rounded-full transition-all ${p.barColor} ${
                                    activeIdx === idx ? "opacity-100 ring-1 ring-slate-900/20" : "opacity-40 hover:opacity-75"
                                }`}
                            />
                        ))}
                    </div>
                </div>

                {/* INTERACTIVE 3-TAB PROJECT SWITCHER */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {experienceProjects.map((p, idx) => {
                        const isSelected = activeIdx === idx;
                        return (
                            <button
                                type="button"
                                key={p.title}
                                onClick={() => handleSelectProject(idx)}
                                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                                    isSelected
                                        ? "border-indigo-400 bg-indigo-50/80 shadow-xs ring-1 ring-indigo-200"
                                        : "border-slate-900/10 bg-slate-50/70 hover:border-indigo-200 hover:bg-white"
                                }`}
                            >
                                <span
                                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm transition ${
                                        isSelected
                                            ? "bg-indigo-600 text-white shadow-xs"
                                            : "bg-white text-indigo-700 border border-slate-900/10"
                                    }`}
                                >
                                    {p.icon}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1">
                                        <span className="truncate text-sm font-black text-slate-950">
                                            {p.phase} · {p.title}
                                        </span>
                                        <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[9.5px] font-bold text-slate-600 border border-slate-900/5">
                                            {p.duration}
                                        </span>
                                    </div>
                                    <p className="truncate text-[10.5px] font-medium text-slate-500">
                                        {p.subtitle}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* ACTIVE PROJECT DETAIL PANEL */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="mt-4 rounded-2xl border border-slate-900/10 bg-slate-50/60 p-4 sm:p-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-700">
                                    Project {active.phase} · {active.date}
                                </p>
                                <h4 className="mt-0.5 text-lg font-black text-slate-950 sm:text-xl">
                                    {active.title} — {active.subtitle}
                                </h4>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {active.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-md border border-slate-900/10 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {active.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5">
                            {active.bullets.map((bullet) => (
                                <li
                                    key={bullet}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                                >
                                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                                    <span>{bullet}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-900/10 pt-3">
                            <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Tech:
                            </span>
                            {visibleTech.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded border border-indigo-200/70 bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-700"
                                >
                                    {tech}
                                </span>
                            ))}
                            {active.tech.length > INITIAL_TECH_VISIBLE && (
                                <button
                                    type="button"
                                    onClick={() => setShowAllTech((prev) => !prev)}
                                    className="rounded border border-slate-900/10 bg-slate-200/70 px-2 py-0.5 text-[10px] font-bold text-slate-700 transition hover:bg-indigo-100 hover:text-indigo-700"
                                >
                                    {showAllTech
                                        ? "Show less"
                                        : `+${active.tech.length - INITIAL_TECH_VISIBLE} more`}
                                </button>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {/* COMPACT EDUCATION CARD */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative mt-4 overflow-hidden rounded-2xl border border-indigo-200/70 bg-white p-4 shadow-xs sm:p-5"
            >
                <div className="absolute inset-y-0 left-0 w-1 bg-indigo-600" />
                <div className="flex flex-col gap-3 pl-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3 sm:items-center">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                            <GraduationCap size={20} />
                        </span>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-700">
                                Education
                            </p>
                            <h3 className="text-sm font-black text-slate-950 sm:text-lg">
                                B.Tech in Information Technology
                            </h3>
                            <p className="text-xs text-slate-600">
                                Chandigarh Engineering College, CGC Landran · Punjab, India
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600">
                            08/2022 – 06/2026
                        </span>
                        <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[11px] font-black text-emerald-700">
                            CGPA: 8.04 / 10
                        </span>
                    </div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
