import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3, Video, Briefcase, GraduationCap } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { projects as projectData, type Project } from "../lib/constants";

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
                    <Layers3 size={12} /> Featured Platform
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-2 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-600 bg-clip-text text-2xl font-black text-transparent sm:text-4xl md:text-5xl"
                >
                    SK Workspace — AI-Powered Full-Stack SaaS Platform
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="mx-auto mt-1 max-w-xl text-xs text-slate-600 sm:text-[13px]"
                >
                    Unified workspace integrating video automation, website diagnostics, business operations, exam preparation, and AI-powered workflows.
                </motion.p>
            </div>

            {featured && <FeaturedProject project={featured} />}

            {secondary.length > 0 && (
                <div className="mt-5 grid w-full gap-4 md:grid-cols-2">
                    {secondary.map((project, idx) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.06 }}
                            className="gsap-card flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/90 p-4 shadow-md backdrop-blur-xl sm:p-5"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                                        {project.category}
                                    </span>
                                    <span className="rounded-full border border-slate-900/10 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                                        {project.date}
                                    </span>
                                </div>

                                <h3 className="mt-1.5 text-lg font-black tracking-tight text-slate-950 sm:text-xl">
                                    {project.title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                    {project.description}
                                </p>

                                {project.highlights && project.highlights.length > 0 && (
                                    <ul className="mt-3 space-y-1.5">
                                        {project.highlights.map((item) => (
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
                                    {project.tech.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded border border-slate-900/10 bg-white px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-600"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                                {project.live && (
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-950 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600"
                                    >
                                        Open {project.title} <ArrowUpRight size={13} />
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>
            )}
        </SectionWrapper>
    );
}

function FeaturedProject({ project }: { project: Project }) {
    const workspaces = [
        {
            num: "01",
            icon: Video,
            name: "Shorts Studio",
            badge: "Video Automation",
            color: "text-rose-600 bg-rose-50 border-rose-200",
            desc: "Video splitting, AI SEO generation, Cloudinary storage, and multi-channel Google OAuth publishing.",
        },
        {
            num: "02",
            icon: Briefcase,
            name: "Web & Audit Engines",
            badge: "Diagnostics & Security",
            color: "text-cyan-600 bg-cyan-50 border-cyan-200",
            desc: "Website speed/SEO diagnostics (Web Engine) and codebase security auditing with PR automation (Audit Engine).",
        },
        {
            num: "03",
            icon: GraduationCap,
            name: "Games, Exam Prep & Resume",
            badge: "Realtime & AI Tools",
            color: "text-purple-600 bg-purple-50 border-purple-200",
            desc: "Unified multiplayer Games hub, timed Exam Prep simulator with AI Mentor, and ATS Resume Engine + Chrome autofill.",
        },
    ];

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gsap-card group relative w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-white/90 p-3 sm:p-5 shadow-lg backdrop-blur-xl"
        >
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-4 sm:gap-6 items-center">
                {/* LEFT: LIVE PREVIEW IN DESKTOP FORMAT (NO ABOVE BAR) */}
                <div className="flex min-w-0 flex-col justify-center">
                    <ProjectVisual project={project} />
                </div>

                {/* RIGHT: COMPACT DETAILS & 3 WORKSPACES */}
                <div className="flex min-w-0 flex-col justify-center">
                    {/* Header line */}
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                            {project.date}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Active Platform
                        </span>
                    </div>

                    <h3 className="mt-1 text-xl sm:text-2xl font-black tracking-tight text-slate-950">
                        {project.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {project.description}
                    </p>

                    {/* CORE WORKSPACES - COMPACT LIST */}
                    <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                                Core Workspaces & Engines
                            </span>
                        </div>
                        {workspaces.map((ws) => (
                            <div
                                key={ws.name}
                                className="flex items-start gap-2.5 rounded-xl border border-slate-900/5 bg-slate-50/80 p-2 transition hover:border-indigo-200 hover:bg-white"
                            >
                                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-[10px] font-bold ${ws.color}`}>
                                    <ws.icon size={12} />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                        <h4 className="text-xs font-bold text-slate-950">{ws.name}</h4>
                                        <span className="rounded bg-slate-200/70 px-1.5 py-0.2 text-[9px] font-semibold text-slate-600">
                                            {ws.badge}
                                        </span>
                                    </div>
                                    <p className="text-[10.5px] leading-tight text-slate-600 mt-0.5">
                                        {ws.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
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
                                Visit & Open Platform <ArrowUpRight size={14} />
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

function ProjectVisual({ project }: { project: Project }) {
    const [iframeLoaded, setIframeLoaded] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const updateScale = () => {
            const width = el.clientWidth;
            if (width > 0) {
                setScale(width / 1280);
            }
        };

        updateScale();
        const observer = new ResizeObserver(updateScale);
        observer.observe(el);
        window.addEventListener("resize", updateScale);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateScale);
        };
    }, []);

    return (
        <div className="p-0.5 sm:p-3">
            <div className="overflow-hidden rounded-xl border border-slate-900/15 bg-slate-950 shadow-md">
                {/* Browser-style Live Preview Header */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-slate-900/95 px-3 py-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 truncate font-mono text-[10px] text-slate-400">
                            sk-hub.in
                        </span>
                    </div>
                    {project.live && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-200 transition hover:bg-indigo-500 hover:text-white"
                        >
                            Open <ArrowUpRight size={11} />
                        </a>
                    )}
                </div>

                <div
                    ref={containerRef}
                    className="group/browser relative aspect-[16/10] w-full overflow-hidden bg-slate-950"
                >
                    {!iframeLoaded && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-950 text-xs font-medium text-slate-400">
                            Loading live preview...
                        </div>
                    )}

                    {/* Zoomed-out 1280x800 desktop live preview across all screen sizes */}
                    {project.live && scale > 0 && (
                        <iframe
                            src={project.live}
                            title="SK Workspace Live Desktop Preview"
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
                </div>
            </div>
        </div>
    );
}
