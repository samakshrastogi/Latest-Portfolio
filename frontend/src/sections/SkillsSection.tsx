import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";
import { useState, type ReactNode } from "react";
import { skills as skillData, type SkillGroup } from "../lib/constants";

// ICONS
import {
    SiReact,
    SiNodedotjs,
    SiDjango,
    SiMongodb,
    SiPostgresql,
    SiTypescript,
    SiJavascript,
    SiHtml5,
    SiExpress,
    SiVercel,
    SiNetlify,
    SiRender,
    SiGoogle,
    SiBootstrap,
    SiPython,
    SiRedis,
    SiSocketdotio,
    SiMermaid,
    SiPandas,
    SiNumpy,
    SiPlotly,
    SiPytorch,
    SiVite,
    SiTailwindcss,
    SiNextdotjs,
    SiGit,
    SiGithub,
    SiPostman,
} from "react-icons/si";

import {
    FaAws,
    FaMicrosoft,
    FaBrain,
    FaCss3Alt,
    FaDatabase,
    FaLock,
    FaServer,
    FaCloud,
    FaLayerGroup,
    FaChartLine,
    FaCodeBranch,
} from "react-icons/fa";

const categoryMeta: Record<string, { icon: ReactNode; badge: string; title: string; bar: string }> = {
    "programming-languages": {
        icon: <FaCodeBranch />,
        badge: "bg-indigo-500/12 text-indigo-700 ring-indigo-200",
        title: "text-indigo-700",
        bar: "bg-indigo-500",
    },
    "backend-apis": {
        icon: <FaServer />,
        badge: "bg-blue-500/12 text-blue-700 ring-blue-200",
        title: "text-blue-700",
        bar: "bg-blue-500",
    },
    "databases-caching": {
        icon: <FaDatabase />,
        badge: "bg-emerald-500/12 text-emerald-700 ring-emerald-200",
        title: "text-emerald-700",
        bar: "bg-emerald-500",
    },
    "frontend-technologies": {
        icon: <SiReact />,
        badge: "bg-cyan-500/12 text-cyan-700 ring-cyan-200",
        title: "text-cyan-700",
        bar: "bg-cyan-500",
    },
    "ai-automation": {
        icon: <FaBrain />,
        badge: "bg-violet-500/12 text-violet-700 ring-violet-200",
        title: "text-violet-700",
        bar: "bg-violet-500",
    },
    "auth-security": {
        icon: <FaLock />,
        badge: "bg-rose-500/12 text-rose-700 ring-rose-200",
        title: "text-rose-700",
        bar: "bg-rose-500",
    },
    "engineering-automation": {
        icon: <FaBrain />,
        badge: "bg-violet-500/12 text-violet-700 ring-violet-200",
        title: "text-violet-700",
        bar: "bg-violet-500",
    },
    "development-tools": {
        icon: <SiGit />,
        badge: "bg-amber-500/12 text-amber-700 ring-amber-200",
        title: "text-amber-700",
        bar: "bg-amber-500",
    },
    frontend: {
        icon: <SiReact />,
        badge: "bg-cyan-500/12 text-cyan-700 ring-cyan-200",
        title: "text-cyan-700",
        bar: "bg-cyan-500",
    },
    backend: {
        icon: <FaServer />,
        badge: "bg-blue-500/12 text-blue-700 ring-blue-200",
        title: "text-blue-700",
        bar: "bg-blue-500",
    },
    database: {
        icon: <FaDatabase />,
        badge: "bg-emerald-500/12 text-emerald-700 ring-emerald-200",
        title: "text-emerald-700",
        bar: "bg-emerald-500",
    },
    "cloud-devops": {
        icon: <FaCloud />,
        badge: "bg-sky-500/12 text-sky-700 ring-sky-200",
        title: "text-sky-700",
        bar: "bg-sky-500",
    },
    "ai-ml": {
        icon: <FaBrain />,
        badge: "bg-violet-500/12 text-violet-700 ring-violet-200",
        title: "text-violet-700",
        bar: "bg-violet-500",
    },
    "data-viz": {
        icon: <FaChartLine />,
        badge: "bg-teal-500/12 text-teal-700 ring-teal-200",
        title: "text-teal-700",
        bar: "bg-teal-500",
    },
    "apis-realtime": {
        icon: <FaCodeBranch />,
        badge: "bg-indigo-500/12 text-indigo-700 ring-indigo-200",
        title: "text-indigo-700",
        bar: "bg-indigo-500",
    },
    "security-systems": {
        icon: <FaLock />,
        badge: "bg-rose-500/12 text-rose-700 ring-rose-200",
        title: "text-rose-700",
        bar: "bg-rose-500",
    },
};

const corePillars = [
    {
        title: "Core Backend",
        stack: "Python · Django / DRF · Node.js",
        proof: "100+ REST endpoints, RBAC, approval workflows & background queues shipped at Nokia.",
        icon: <FaServer size={16} />,
        accent: "border-blue-200 bg-blue-50/60 text-blue-700",
    },
    {
        title: "Full-Stack SaaS",
        stack: "Next.js 16 · React 19 · TypeScript",
        proof: "Built SK Hub with 6 integrated engines, Chrome extension & responsive dashboards.",
        icon: <SiReact size={16} />,
        accent: "border-cyan-200 bg-cyan-50/60 text-cyan-700",
    },
    {
        title: "Data, Cache & AI",
        stack: "MongoDB · SQL · Redis · Gemini",
        proof: "Workflow automation, ATS resume scoring, AI mentoring & scheduled media pipelines.",
        icon: <FaBrain size={16} />,
        accent: "border-violet-200 bg-violet-50/60 text-violet-700",
    },
];

const skillProof: Record<string, string> = {
    python: "Nokia",
    django: "Nokia",
    "djangorestframework(drf)": "Nokia",
    "next.js16": "SK Hub",
    mongodb: "SK Hub",
    redis: "SK Hub",
    googlegemini: "SK Hub",
    "role-basedaccesscontrol(rbac)": "Nokia",
    googleoauth: "SK Hub",
};

const INITIAL_VISIBLE_SKILLS = 8;

const iconMap: Record<string, ReactNode> = {
    // PROGRAMMING LANGUAGES
    python: <SiPython className="text-amber-600" />,
    typescript: <SiTypescript className="text-blue-600" />,
    javascript: <SiJavascript className="text-amber-500" />,
    sql: <FaDatabase className="text-blue-600" />,

    // FRONTEND
    "next.js16": <SiNextdotjs className="text-slate-950" />,
    "nextjs": <SiNextdotjs className="text-slate-950" />,
    react: <SiReact className="text-cyan-600" />,
    "react.js": <SiReact className="text-cyan-600" />,
    vite: <SiVite className="text-purple-500" />,
    tailwindcss: <SiTailwindcss className="text-cyan-500" />,
    "tailwind css": <SiTailwindcss className="text-cyan-500" />,
    html: <SiHtml5 className="text-orange-500" />,
    html5: <SiHtml5 className="text-orange-500" />,
    css: <FaCss3Alt className="text-blue-400" />,
    css3: <FaCss3Alt className="text-blue-400" />,
    bootstrap: <SiBootstrap className="text-violet-600" />,
    djangotemplates: <SiDjango className="text-emerald-600" />,

    // BACKEND
    nodejs: <SiNodedotjs className="text-green-500" />,
    "node.js": <SiNodedotjs className="text-green-500" />,
    node: <SiNodedotjs className="text-green-500" />,
    django: <SiDjango className="text-emerald-600" />,
    djangorestframework: <SiDjango className="text-emerald-600" />,
    "djangorestframework(drf)": <SiDjango className="text-emerald-600" />,
    drf: <SiDjango className="text-emerald-600" />,
    express: <SiExpress className="text-slate-600" />,
    "express.js": <SiExpress className="text-slate-600" />,
    "restapis": <FaServer className="text-indigo-600" />,
    "restfulapis": <FaServer className="text-indigo-600" />,
    celery: <FaServer className="text-emerald-600" />,
    apscheduler: <FaServer className="text-indigo-700" />,
    "paramiko/asyncssh": <FaServer className="text-blue-300" />,

    // DATABASE & CACHING
    mongodb: <SiMongodb className="text-green-500" />,
    postgresql: <SiPostgresql className="text-blue-400" />,
    sqlite: <FaDatabase className="text-slate-500" />,
    sqlite3: <FaDatabase className="text-slate-500" />,
    redis: <SiRedis className="text-red-400" />,

    // ENGINEERING & AUTOMATION
    workflowautomation: <FaCodeBranch className="text-indigo-600" />,
    backgroundjobprocessing: <FaServer className="text-emerald-600" />,
    dataprocessing: <FaChartLine className="text-blue-500" />,
    jwtauthentication: <FaLock className="text-amber-500" />,
    "role-basedaccesscontrol(rbac)": <FaLock className="text-indigo-600" />,
    googleoauth: <SiGoogle className="text-red-400" />,
    googlegemini: <FaBrain className="text-indigo-600" />,

    // DEVELOPMENT TOOLS
    git: <SiGit className="text-orange-500" />,
    github: <SiGithub className="text-slate-900" />,
    postman: <SiPostman className="text-orange-500" />,

    // CLOUD
    aws: <FaAws className="text-orange-400" />,
    "awss3": <FaAws className="text-orange-400" />,
    "s3/storageintegrations": <FaAws className="text-orange-400" />,
    cloudfront: <FaCloud className="text-slate-600" />,
    azure: <FaMicrosoft className="text-blue-500" />,
    azuresso: <FaMicrosoft className="text-blue-500" />,
    googlesso: <SiGoogle className="text-red-400" />,

    // DEVOPS
    vercel: <SiVercel className="text-slate-950" />,
    netlify: <SiNetlify className="text-cyan-600" />,
    render: <SiRender className="text-violet-600" />,
    pemdeployment: <FaLock className="text-amber-400" />,
    gunicorn: <FaServer className="text-green-600" />,
    whitenoise: <FaCloud className="text-slate-600" />,

    // AI
    ai: <FaBrain className="text-violet-600" />,
    "ai/ml": <FaBrain className="text-violet-600" />,
    llms: <FaBrain className="text-violet-600" />,
    whisper: <FaBrain className="text-violet-600" />,
    "faster-whisper": <FaBrain className="text-violet-600" />,
    "whisper/faster-whisper": <FaBrain className="text-violet-600" />,
    ollama: <FaBrain className="text-violet-600" />,
    langchain: <FaBrain className="text-emerald-700" />,
    langgraph: <FaBrain className="text-emerald-700" />,
    "opencv/pillow": <FaBrain className="text-blue-300" />,
    spacy: <FaBrain className="text-cyan-600" />,
    "sentence-transformers": <FaBrain className="text-violet-600" />,
    pytorch: <SiPytorch className="text-orange-400" />,

    // DATA
    pandas: <SiPandas className="text-blue-300" />,
    numpy: <SiNumpy className="text-blue-400" />,
    openpyxl: <FaChartLine className="text-emerald-700" />,
    plotly: <SiPlotly className="text-cyan-600" />,
    matplotlib: <FaChartLine className="text-yellow-300" />,

    // APIS / REALTIME
    playwright: <FaCodeBranch className="text-emerald-600" />,
    sse: <FaCodeBranch className="text-indigo-700" />,
    "socket.io": <SiSocketdotio className="text-slate-950" />,
    bullmq: <FaCodeBranch className="text-rose-600" />,
    gmailapi: <SiGoogle className="text-red-500" />,
    mermaid: <SiMermaid className="text-pink-600" />,

    // TOOLS
    ffmpeg: <FaServer className="text-slate-500" />,
    nodemailer: <FaServer className="text-slate-500" />,

    // SECURITY
    datamasking: <FaLock className="text-red-400" />,
    encryption: <FaLock className="text-red-400" />,

    // SYSTEM
    spritesheets: <FaServer className="text-slate-500" />,
    virtualenvironments: <FaServer className="text-slate-500" />,
};

/* ================= ICON COMPONENT ================= */

function SkillIcon({ skill }: { skill: string }) {
    const key = skill.toLowerCase().replace(/\s+/g, "");

    return (
        <span className="text-base">
            {iconMap[key] || <span className="text-slate-500">•</span>}
        </span>
    );
}

function SkillChip({
    skill,
    variant = "default",
}: {
    skill: string;
    variant?: "default" | "core";
}) {
    const proof = skillProof[skill.toLowerCase().replace(/\s+/g, "")];
    const className =
        variant === "core"
            ? "flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50"
            : "flex items-center gap-1.5 rounded-lg border border-slate-900/10 bg-slate-50/70 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-900 sm:px-2.5";

    return (
        <div className={className} title={proof ? `Used in production at ${proof}` : undefined}>
            <SkillIcon skill={skill} />
            <span className="whitespace-nowrap">{skill}</span>
        </div>
    );
}

/* ================= MAIN ================= */

export default function SkillsSection() {
    const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

    const skills: SkillGroup[] = [...skillData].sort((a, b) => {
        const posA = a.position ?? 9999;
        const posB = b.position ?? 9999;
        return posA - posB;
    });

    const toggleGroup = (id: string) => {
        setExpandedGroups((current) => ({
            ...current,
            [id]: !current[id],
        }));
    };

    return (
        <SectionWrapper id="skills" variant="indigo">

            <SectionHeader
                title="Skills & Expertise"
                subtitle="Technologies and tools I use to build scalable production systems."
                className="mb-5 sm:mb-7"
            />

            {/* ================= 3 CORE STRENGTH PILLARS ================= */}
            <div className="mb-5 grid w-full gap-2.5 sm:grid-cols-3 sm:gap-3">
                {corePillars.map((pillar) => (
                    <motion.div
                        key={pillar.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-xl border border-slate-900/10 bg-white p-3 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm sm:p-3.5"
                    >
                        <div className="flex items-center gap-2.5">
                            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${pillar.accent}`}>
                                {pillar.icon}
                            </span>
                            <div className="min-w-0">
                                <h3 className="text-xs font-black text-slate-950 sm:text-sm">{pillar.title}</h3>
                                <p className="truncate text-[10.5px] font-bold text-indigo-700">{pillar.stack}</p>
                            </div>
                        </div>
                        <p className="mt-2 text-[11px] leading-snug text-slate-600">{pillar.proof}</p>
                    </motion.div>
                ))}
            </div>

            {/* ================= 3-COLUMN BALANCED GRID (DB + DEV TOOLS STACKED IN SAME SLOT) ================= */}
            {(() => {
                const byId = (id: string) => skills.find((g) => g.id === id);
                const topRow = ["programming-languages", "backend-apis", "frontend-technologies"]
                    .map(byId)
                    .filter((g): g is SkillGroup => Boolean(g));
                const aiCard = byId("ai-automation");
                const authCard = byId("auth-security");
                const dbCard = byId("databases-caching");
                const devCard = byId("development-tools");

                const renderCard = (group: SkillGroup, extraClass = "") => {
                    const meta = categoryMeta[group.id] ?? {
                        icon: <FaLayerGroup />,
                        badge: "bg-indigo-500/12 text-indigo-700 ring-indigo-200",
                        title: "text-indigo-700",
                        bar: "bg-indigo-500",
                    };
                    const isExpanded = expandedGroups[group.id] ?? false;
                    const visibleSkills = isExpanded
                        ? group.items
                        : group.items.slice(0, INITIAL_VISIBLE_SKILLS);
                    const hiddenCount = group.items.length - visibleSkills.length;

                    return (
                        <div
                            key={group.id}
                            className={`group relative flex flex-col overflow-hidden rounded-xl border border-slate-900/10 bg-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md ${extraClass}`}
                        >
                            <div className={`absolute inset-x-0 top-0 h-[3px] ${meta.bar} opacity-75`} />

                            <div className="mb-2.5 flex items-center gap-2.5">
                                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm ring-1 ${meta.badge}`}>
                                    {meta.icon}
                                </span>
                                <h3 className={`truncate text-sm font-black sm:text-base ${meta.title}`}>
                                    {group.category}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {visibleSkills.map((skill) => (
                                    <SkillChip key={skill} skill={skill} />
                                ))}
                            </div>

                            {group.items.length > INITIAL_VISIBLE_SKILLS && (
                                <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    onClick={() => toggleGroup(group.id)}
                                    className="mt-auto inline-flex min-h-7 w-fit items-center justify-center rounded-lg border border-slate-900/10 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-50"
                                    style={{ marginTop: "0.75rem" }}
                                >
                                    {isExpanded ? "Show less" : `Show ${hiddenCount} more`}
                                </button>
                            )}
                        </div>
                    );
                };

                return (
                    <div className="space-y-3 sm:space-y-3.5">
                        {/* Row 1: 3 Cards */}
                        <div className="grid w-full grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
                            {topRow.map((g) => renderCard(g, "h-full p-3.5 sm:p-4"))}
                        </div>

                        {/* Row 2: 3 Columns — Databases & Development Tools tightly stacked in column 3 */}
                        <div className="grid w-full grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
                            {aiCard && renderCard(aiCard, "h-full p-3.5 sm:p-4")}
                            {authCard && renderCard(authCard, "h-full p-3.5 sm:p-4")}
                            <div className="flex flex-col gap-2.5">
                                {dbCard && renderCard(dbCard, "flex-1 px-3.5 py-2.5")}
                                {devCard && renderCard(devCard, "flex-1 px-3.5 py-2.5")}
                            </div>
                        </div>
                    </div>
                );
            })()}
        </SectionWrapper>
    );
}
