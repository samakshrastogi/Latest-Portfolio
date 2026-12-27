import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Layers3 } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";
import {
    FaArrowRight,
    FaChartLine,
    FaCheck,
    FaCloud,
    FaCogs,
    FaDatabase,
    FaLayerGroup,
    FaProjectDiagram,
    FaServer,
} from "react-icons/fa";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const stats = [
    {
        value: "7+",
        label: "AI Modules & Engines",
        sub: "SK Hub & automation",
        icon: <FaServer />,
        accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
    {
        value: "100+",
        label: "Backend Endpoints",
        sub: "DRF & Next.js REST APIs",
        icon: <FaProjectDiagram />,
        accent: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
        value: "11 Mos",
        label: "Nokia Experience",
        sub: "NIVR · STSI · TSHID",
        icon: <FaCloud />,
        accent: "bg-cyan-50 text-cyan-700 border-cyan-200",
    },
    {
        value: "20+",
        label: "Technologies",
        sub: "Python to Next.js 16",
        icon: <FaDatabase />,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
];

const systemFlow = [
    {
        name: "Client",
        detail: "Responsive dashboards & real-time interfaces engineered for speed and clarity.",
        tools: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
        trace: "User clicks Generate Short → uploads metadata",
    },
    {
        name: "API",
        detail: "Structured REST APIs with strict validation, pagination, rate limiting, and RBAC.",
        tools: ["Django REST Framework", "Next.js Route Handlers", "Express.js"],
        trace: "Validates session & plan quota → enqueues job",
    },
    {
        name: "Services",
        detail: "Async pipelines handling AI generation, video rendering, notifications, and audits.",
        tools: ["Celery / BullMQ", "Google Gemini", "FFmpeg", "Node Mailer"],
        trace: "Splits video, generates hook & SEO tags via AI",
    },
    {
        name: "Database",
        detail: "Reliable persistence paired with Redis caching for low-latency reads and queues.",
        tools: ["MongoDB", "PostgreSQL / SQLite", "Redis"],
        trace: "Saves job state, schedule & user history",
    },
    {
        name: "Storage",
        detail: "Signed cloud storage for generated Shorts, resumes, PDFs, and media assets.",
        tools: ["Cloudinary", "S3-compatible Storage", "Edge CDN"],
        trace: "Publishes MP4 & returns watermarked asset URL",
    },
];

const cards = [
    {
        index: "01",
        title: "Engineering",
        subtitle: "Production backend foundations",
        icon: <FaCogs />,
        accent: {
            bar: "bg-blue-500",
            badge: "bg-blue-50 text-blue-700 border-blue-200",
            pill: "bg-blue-50 text-blue-700 border-blue-200",
            check: "bg-blue-50 text-blue-700",
        },
        items: [
            "Modular DRF & Next.js API architecture",
            "RBAC, JWT & Google OAuth security",
            "Async queues & scheduled workflows",
            "Clean schema & validation layers",
        ],
    },
    {
        index: "02",
        title: "System Thinking",
        subtitle: "Decisions built to scale cleanly",
        icon: <FaLayerGroup />,
        accent: {
            bar: "bg-violet-500",
            badge: "bg-violet-50 text-violet-700 border-violet-200",
            pill: "bg-violet-50 text-violet-700 border-violet-200",
            check: "bg-violet-50 text-violet-700",
        },
        items: [
            "Server-side entitlement enforcement",
            "Redis caching & rate-limit guards",
            "Clear separation of UI, API & workers",
            "Graceful fallbacks & error handling",
        ],
    },
    {
        index: "03",
        title: "Impact",
        subtitle: "Measurable engineering outcomes",
        icon: <FaChartLine />,
        accent: {
            bar: "bg-emerald-500",
            badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
            pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
            check: "bg-emerald-50 text-emerald-700",
        },
        items: [
            "3 enterprise apps shipped at Nokia",
            "6 live engines unified under SK Hub",
            "Automated Go/No-Go release audits",
            "End-to-end production deployments",
        ],
    },
];

const shipSteps = ["Design", "Build API", "Secure (RBAC/JWT)", "Automate", "Deploy & Monitor"];

type SystemCardProps = {
    index: string;
    title: string;
    subtitle: string;
    icon: ReactNode;
    accent: { bar: string; badge: string; pill: string; check: string };
    items: string[];
};

function CountUpStat({ value }: { value: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.1 });
    const match = value.match(/^(\d+)(.*)$/);
    const hasNum = Boolean(match);
    const target = match ? Number(match[1]) : 0;
    const suffix = match ? match[2] : value;
    const [display, setDisplay] = useState<number>(0);

    useEffect(() => {
        if (!hasNum || !isInView) return;
        const duration = 850;
        const start = performance.now();
        let raf = 0;

        const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(target * eased));
            if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [isInView, hasNum, target]);

    return (
        <p ref={ref} className="text-2xl font-black text-slate-950 sm:text-3xl">
            {hasNum ? `${display}${suffix}` : value}
        </p>
    );
}

export default function SystemsSection() {
    const [activeNode, setActiveNode] = useState<string>(systemFlow[0].name);
    const activeLayer = systemFlow.find((node) => node.name === activeNode) ?? systemFlow[0];

    return (
        <SectionWrapper id="systems" variant="indigo">
            <SectionHeader
                eyebrow="Architecture"
                icon={<Layers3 size={13} />}
                title="Systems & Impact"
                subtitle="Practical backend architecture, APIs, and product systems shipped with measurable outcomes."
                className="mb-6 sm:mb-8"
            />

            {/* 4 CRISP METRIC CARDS */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                className="mb-5 grid grid-cols-2 gap-2.5 sm:mb-6 sm:grid-cols-4 sm:gap-3.5"
            >
                {stats.map((stat) => (
                    <motion.div
                        key={stat.label}
                        variants={fadeUp}
                        className="flex flex-col items-center rounded-2xl border border-slate-900/10 bg-white p-3.5 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm sm:p-4"
                    >
                        <span className={`mb-2 grid h-9 w-9 place-items-center rounded-xl border text-sm ${stat.accent}`}>
                            {stat.icon}
                        </span>
                        <CountUpStat value={stat.value} />
                        <p className="mt-0.5 text-xs font-bold text-slate-800">{stat.label}</p>
                        <p className="text-[10px] font-medium text-slate-500">{stat.sub}</p>
                    </motion.div>
                ))}
            </motion.div>

            {/* INTERACTIVE SYSTEM FLOW WITH REAL TOOLS & REQUEST TRACE */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mx-auto mb-5 max-w-4xl rounded-2xl border border-slate-900/10 bg-white p-4 shadow-xs sm:mb-6 sm:p-5"
            >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-indigo-700 sm:text-base">
                        System Flow
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Hover or click a layer to inspect
                    </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:flex-nowrap sm:gap-2.5 sm:text-sm">
                    {systemFlow.map((node, index) => {
                        const isActive = node.name === activeNode;
                        return (
                            <div key={node.name} className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveNode(node.name)}
                                    onMouseEnter={() => setActiveNode(node.name)}
                                    className={`rounded-xl border px-3 py-1.5 font-bold transition sm:min-w-24 sm:px-4 sm:py-2 ${
                                        isActive
                                            ? "border-indigo-500 bg-indigo-600 text-white shadow-sm"
                                            : "border-slate-900/10 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                                    }`}
                                >
                                    {node.name}
                                </button>

                                {index < systemFlow.length - 1 && (
                                    <FaArrowRight className="text-xs text-indigo-400" />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="mt-3 rounded-xl border border-indigo-200/70 bg-indigo-50/50 p-3 text-left sm:p-3.5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                            <span className="font-black text-indigo-700">{activeLayer.name}: </span>
                            {activeLayer.detail}
                        </p>
                        <div className="flex shrink-0 flex-wrap gap-1">
                            {activeLayer.tools.map((tool) => (
                                <span
                                    key={tool}
                                    className="rounded border border-indigo-200 bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-700"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>
                    <p className="mt-2 border-t border-indigo-200/50 pt-1.5 font-mono text-[10.5px] text-slate-600">
                        <span className="font-bold text-slate-800">Trace:</span> {activeLayer.trace}
                    </p>
                </div>
            </motion.div>

            {/* 3 COLOR-CODED PILLAR CARDS */}
            <div className="grid gap-3.5 md:grid-cols-3 sm:gap-4">
                {cards.map((card) => (
                    <SystemCard key={card.title} {...card} />
                ))}
            </div>

            {/* HOW I SHIP MICRO-STRIP */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-900/10 bg-white/90 px-4 py-2.5 text-[11px] font-bold text-slate-600">
                <span className="mr-1 text-[10px] font-black uppercase tracking-wider text-indigo-700">
                    How I Ship:
                </span>
                {shipSteps.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-2">
                        <span className="text-slate-800">{step}</span>
                        {i < shipSteps.length - 1 && (
                            <FaArrowRight className="text-[9px] text-indigo-400" />
                        )}
                    </span>
                ))}
            </div>
        </SectionWrapper>
    );
}

function SystemCard({ index, title, subtitle, icon, accent, items }: SystemCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white p-4 shadow-xs transition duration-300 hover:border-indigo-300 hover:shadow-md sm:p-5"
        >
            <div className={`absolute inset-x-0 top-0 h-[3px] ${accent.bar} opacity-80`} />

            <div className={`absolute right-4 top-4 rounded-full border px-2 py-0.5 text-[10px] font-black ${accent.pill}`}>
                {index}
            </div>

            <div className="relative">
                <div className="mb-2 flex items-center gap-2.5">
                    <span className={`grid h-9 w-9 place-items-center rounded-xl border text-sm ${accent.badge}`}>
                        {icon}
                    </span>
                    <div className="min-w-0 pr-10">
                        <h3 className="text-base font-black text-slate-950 sm:text-lg">{title}</h3>
                        <p className="text-[11px] font-medium text-slate-500">{subtitle}</p>
                    </div>
                </div>

                <ul className="mt-3.5 space-y-2 text-xs text-slate-700 sm:text-[13px]">
                    {items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                            <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${accent.check}`}>
                                <FaCheck />
                            </span>
                            <span className="leading-snug">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
}
