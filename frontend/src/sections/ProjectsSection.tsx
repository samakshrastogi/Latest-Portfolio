import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Briefcase,
    Gamepad2,
    Globe,
    GraduationCap,
    ShieldCheck,
    Video,
} from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { projects as projectData, type Project } from "../lib/constants";

const SERVICE_STYLE: Record<string, { icon: typeof Video; badge: string; border: string; button: string }> = {
    "shorts-studio": {
        icon: Video,
        badge: "text-rose-600 bg-rose-50 border-rose-200",
        border: "hover:border-rose-300",
        button: "hover:bg-rose-600",
    },
    "web-engine": {
        icon: Globe,
        badge: "text-cyan-600 bg-cyan-50 border-cyan-200",
        border: "hover:border-cyan-300",
        button: "hover:bg-cyan-600",
    },
    "audit-engine": {
        icon: ShieldCheck,
        badge: "text-emerald-600 bg-emerald-50 border-emerald-200",
        border: "hover:border-emerald-300",
        button: "hover:bg-emerald-600",
    },
    "games-hub": {
        icon: Gamepad2,
        badge: "text-pink-600 bg-pink-50 border-pink-200",
        border: "hover:border-pink-300",
        button: "hover:bg-pink-600",
    },
    "exam-prep-engine": {
        icon: GraduationCap,
        badge: "text-teal-600 bg-teal-50 border-teal-200",
        border: "hover:border-teal-300",
        button: "hover:bg-teal-600",
    },
    "resume-engine": {
        icon: Briefcase,
        badge: "text-indigo-600 bg-indigo-50 border-indigo-200",
        border: "hover:border-indigo-300",
        button: "hover:bg-indigo-600",
    },
};

function getWorkspaceStyle(title: string) {
    const key = title.toLowerCase();
    if (key.includes("shorts")) return SERVICE_STYLE["shorts-studio"];
    if (key.includes("web")) return SERVICE_STYLE["web-engine"];
    if (key.includes("audit")) return SERVICE_STYLE["audit-engine"];
    if (key.includes("game")) return SERVICE_STYLE["games-hub"];
    if (key.includes("exam")) return SERVICE_STYLE["exam-prep-engine"];
    return SERVICE_STYLE["resume-engine"];
}

export default function ProjectsSection() {
    const projects = [...projectData].sort((a, b) => (a.position ?? 9999) - (b.position ?? 9999));
    const featured = projects.find((project) => project.featured) ?? projects[0];
    const secondary = projects.filter((project) => project.id !== featured?.id);

    return (
        <SectionWrapper id="projects" variant="purple">
            {/* COMPACT SECTION HEADER */}
            <div className="mb-4 text-center sm:mb-6">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-700"
                >
                    <img src="/images/sk-hub-icon.png" alt="" className="h-3.5 w-3.5 object-contain" /> Featured Platform
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-2 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-600 bg-clip-text text-2xl font-black text-transparent sm:text-4xl md:text-5xl"
                >
                    SK Hub — AI-Powered Full-Stack SaaS Platform
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="mx-auto mt-1 max-w-xl text-xs text-slate-600 sm:text-[13px]"
                >
                    Unified workspace integrating video automation, website diagnostics, security audits, realtime games, exam preparation, and resume tailoring.
                </motion.p>
            </div>

            {featured && <FeaturedProject project={featured} />}

            {secondary.length > 0 && (
                <div className="mt-5 grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3 items-stretch">
                    {secondary.map((project, idx) => {
                        const style = SERVICE_STYLE[project.id] || SERVICE_STYLE["resume-engine"];
                        const Icon = style.icon;
                        const visibleTech = project.tech.slice(0, 4);
                        const extraTechCount = Math.max(0, project.tech.length - visibleTech.length);
                        return (
                            <motion.article
                                key={project.id}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                className={`gsap-card flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/90 p-4 shadow-md backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 sm:p-5 ${style.border}`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}>
                                            <Icon size={17} />
                                        </span>
                                        <span className="rounded-full border border-slate-900/10 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 truncate">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 text-lg font-black tracking-tight text-slate-950 sm:text-xl">
                                        {project.title}
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3 min-h-[3.6rem]">
                                        {project.description}
                                    </p>

                                    {project.highlights && project.highlights.length > 0 && (
                                        <ul className="mt-3 space-y-1.5">
                                            {project.highlights.slice(0, 2).map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2 text-[11px] leading-snug text-slate-700"
                                                >
                                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                <div className="mt-4 space-y-3 border-t border-slate-900/10 pt-3">
                                    <div className="flex flex-wrap gap-1">
                                        {visibleTech.map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded border border-slate-900/10 bg-white px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-600"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                        {extraTechCount > 0 && (
                                            <span className="rounded border border-slate-900/10 bg-slate-50 px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-500">
                                                +{extraTechCount}
                                            </span>
                                        )}
                                    </div>
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-950 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 ${style.button}`}
                                        >
                                            View Live <ArrowUpRight size={13} />
                                        </a>
                                    )}
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            )}
        </SectionWrapper>
    );
}

function FeaturedProject({ project }: { project: Project }) {
    const workspaces = project.workspaces || [];
    const [activeWorkspaceIndex, setActiveWorkspaceIndex] = useState<number | null>(null);
    const activeWorkspace =
        activeWorkspaceIndex !== null ? workspaces[activeWorkspaceIndex] ?? null : null;

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-white p-3 sm:p-5 shadow-lg"
        >
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-4 sm:gap-6 items-center">
                {/* LEFT: CRISP STATIC PREVIEW / SELECTED ENGINE / OPT-IN LIVE IFRAME */}
                <div className="flex min-w-0 flex-col justify-center">
                    <ProjectVisual
                        project={project}
                        activeWorkspace={activeWorkspace}
                        onClearWorkspace={() => setActiveWorkspaceIndex(null)}
                    />
                </div>

                {/* RIGHT: REAL SK HUB LOGO & INTERACTIVE 6 CORE WORKSPACES */}
                <div className="flex min-w-0 flex-col justify-center">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                            {project.date}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Active Platform
                        </span>
                    </div>

                    <div className="mt-2 flex items-center gap-2.5">
                        <img
                            src="/images/sk-hub-logo.png"
                            alt="SK Hub"
                            className="h-8 w-auto object-contain sm:h-9"
                        />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {project.description}
                    </p>

                    {/* CORE WORKSPACES - INTERACTIVE 2x3 GRID FROM constants.ts */}
                    <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                                Core Workspaces &amp; Engines ({workspaces.length}) — click to inspect
                            </span>
                            {activeWorkspace && (
                                <button
                                    type="button"
                                    onClick={() => setActiveWorkspaceIndex(null)}
                                    className="text-[10px] font-bold text-indigo-600 hover:underline"
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {workspaces.map((ws, idx) => {
                                const style = getWorkspaceStyle(ws.title);
                                const Icon = style.icon;
                                const isSelected = activeWorkspaceIndex === idx;
                                return (
                                    <button
                                        type="button"
                                        key={ws.title}
                                        onClick={() =>
                                            setActiveWorkspaceIndex(isSelected ? null : idx)
                                        }
                                        className={`flex items-start gap-2 rounded-xl border p-2 text-left transition ${
                                            isSelected
                                                ? "border-indigo-400 bg-indigo-50/90 shadow-sm ring-1 ring-indigo-300/60"
                                                : "border-slate-900/5 bg-slate-50/80 hover:border-indigo-200 hover:bg-white"
                                        }`}
                                    >
                                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-[10px] font-bold ${style.badge}`}>
                                            <Icon size={12} />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <h4 className="text-xs font-bold text-slate-950 truncate">{ws.title}</h4>
                                            <p className="text-[10px] leading-tight text-slate-600 mt-0.5 truncate">
                                                {ws.subtitle}
                                            </p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* TECH STACK PILLS */}
                    <div className="mt-3 flex flex-wrap gap-1">
                        {project.tech.map((technology) => (
                            <span
                                key={technology}
                                className="rounded border border-slate-900/10 bg-white px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-600"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                    {/* ACTION BUTTON */}
                    {project.live && (
                        <div className="mt-3 flex items-center gap-2">
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600"
                            >
                                Visit SK Hub <ArrowUpRight size={14} />
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

function ProjectVisual({
    project,
    activeWorkspace,
    onClearWorkspace,
}: {
    project: Project;
    activeWorkspace: NonNullable<Project["workspaces"]>[number] | null;
    onClearWorkspace: () => void;
}) {
    const [showLiveIframe, setShowLiveIframe] = useState(false);
    const [iframeLoaded, setIframeLoaded] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0);

    useEffect(() => {
        if (!showLiveIframe) return;
        const el = containerRef.current;
        if (!el) return;

        const updateScale = () => {
            const width = el.clientWidth;
            if (width > 0) setScale(width / 1280);
        };

        updateScale();
        const observer = new ResizeObserver(updateScale);
        observer.observe(el);
        return () => observer.disconnect();
    }, [showLiveIframe]);

    const activeStyle = activeWorkspace ? getWorkspaceStyle(activeWorkspace.title) : null;
    const ActiveIcon = activeStyle?.icon;

    return (
        <div className="p-0.5 sm:p-2">
            <div className="overflow-hidden rounded-xl border border-slate-900/15 bg-slate-950 shadow-md">
                {/* Browser-style Header */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-slate-900/95 px-3 py-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 truncate font-mono text-[10px] text-slate-400">
                            {activeWorkspace ? `sk-hub.in · ${activeWorkspace.title}` : "sk-hub.in"}
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        {project.live && !activeWorkspace && (
                            <button
                                type="button"
                                onClick={() => {
                                    setShowLiveIframe((prev) => !prev);
                                    setIframeLoaded(false);
                                }}
                                className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-200 transition hover:bg-indigo-500 hover:text-white"
                            >
                                {showLiveIframe ? "Static View" : "Live Preview"}
                            </button>
                        )}
                        {project.live && (
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white transition hover:bg-indigo-500"
                            >
                                Open <ArrowUpRight size={11} />
                            </a>
                        )}
                    </div>
                </div>

                <div
                    ref={containerRef}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950"
                >
                    {activeWorkspace && activeStyle && ActiveIcon ? (
                        <div className="flex h-full flex-col justify-between bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 p-5 text-white sm:p-6">
                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${activeStyle.badge}`}>
                                        <ActiveIcon size={19} />
                                    </span>
                                    <button
                                        type="button"
                                        onClick={onClearWorkspace}
                                        className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-slate-200 hover:bg-white/15"
                                    >
                                        Back to Preview
                                    </button>
                                </div>
                                <h4 className="mt-4 text-xl font-black tracking-tight sm:text-2xl">
                                    {activeWorkspace.title}
                                </h4>
                                <p className="mt-1.5 text-xs font-semibold text-cyan-300 sm:text-sm">
                                    {activeWorkspace.subtitle}
                                </p>
                                <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                                    Part of the unified SK Hub platform — accessible under one account with shared authentication, role-based access, and responsive dashboards.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 pt-4">
                                <a
                                    href={project.live || "https://sk-hub.in"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-black text-slate-950 shadow-sm transition hover:bg-cyan-300"
                                >
                                    Launch on SK Hub <ArrowUpRight size={13} />
                                </a>
                            </div>
                        </div>
                    ) : showLiveIframe && project.live ? (
                        <>
                            {!iframeLoaded && (
                                <div className="absolute inset-0 flex items-center justify-center bg-slate-950 text-xs font-medium text-slate-400">
                                    Loading live preview...
                                </div>
                            )}
                            {scale > 0 && (
                                <iframe
                                    src={project.live}
                                    title="SK Hub Live Desktop Preview"
                                    onLoad={() => setIframeLoaded(true)}
                                    className="absolute top-0 left-0 border-0"
                                    style={{
                                        width: "1280px",
                                        minWidth: "1280px",
                                        maxWidth: "none",
                                        height: "800px",
                                        transform: `scale(${scale})`,
                                        transformOrigin: "top left",
                                    }}
                                />
                            )}
                        </>
                    ) : (
                        <div className="relative h-full w-full">
                            <img
                                src="/images/sk-control-preview.png"
                                alt="SK Hub Platform Dashboard Preview"
                                className="h-full w-full object-cover object-top"
                            />
                            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-slate-950/90 via-slate-950/55 to-transparent p-3 pt-10">
                                <div className="flex items-center gap-2">
                                    <img src="/images/sk-hub-icon.png" alt="" className="h-6 w-6 rounded-md bg-white p-0.5 object-contain" />
                                    <span className="text-[11px] font-bold text-white">
                                        6 Integrated AI Engines · Live on sk-hub.in
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowLiveIframe(true)}
                                    className="rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-black text-slate-950 shadow-sm transition hover:bg-cyan-300"
                                >
                                    Load Live
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
