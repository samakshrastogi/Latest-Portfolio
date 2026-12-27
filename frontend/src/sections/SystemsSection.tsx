import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Layers3 } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";
import {
    FaChartLine,
    FaCheck,
    FaCloud,
    FaCogs,
    FaDatabase,
    FaLayerGroup,
    FaProjectDiagram,
    FaServer,
    FaArrowRight,
} from "react-icons/fa";

const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
};

const stats = [
    { value: "7+", label: "AI Modules & Engines", icon: <FaServer /> },
    { value: "100+", label: "Backend Endpoints", icon: <FaProjectDiagram /> },
    { value: "11 Mos", label: "Nokia Experience", icon: <FaCloud /> },
    { value: "20+", label: "Technologies", icon: <FaDatabase /> },
];

const systemFlow = [
    {
        name: "Client",
        detail: "Next.js 16, React 19, TypeScript & Tailwind CSS responsive UIs with real-time state updates.",
    },
    {
        name: "API",
        detail: "RESTful APIs built with Django REST Framework (DRF), Next.js Route Handlers & Express.js.",
    },
    {
        name: "Services",
        detail: "Auth/RBAC, background workers (Celery/BullMQ), Google Gemini AI pipelines & FFmpeg processing.",
    },
    {
        name: "Database",
        detail: "MongoDB, PostgreSQL/SQLite & Redis for caching, sessions, rate limiting, and structured persistence.",
    },
    {
        name: "Storage",
        detail: "Cloudinary & S3-compatible object storage for generated Shorts, resumes, and media assets.",
    },
];

const cards = [
    {
        index: "01",
        title: "Engineering",
        subtitle: "Backend foundations for production systems",
        icon: <FaCogs />,
        items: [
            "Modular backend architecture",
            "Secure authentication",
            "REST API design",
            "Optimized workflows",
        ],
    },
    {
        index: "02",
        title: "System Thinking",
        subtitle: "Design decisions that scale cleanly",
        icon: <FaLayerGroup />,
        items: [
            "Scalable architecture",
            "Clean separation of concerns",
            "Efficient data handling",
            "Performance-first design",
        ],
    },
    {
        index: "03",
        title: "Impact",
        subtitle: "Engineering tied to measurable outcomes",
        icon: <FaChartLine />,
        items: [
            "Real user systems",
            "Automated workflows",
            "Data-driven insights",
            "Production deployments",
        ],
    },
];

type SystemCardProps = {
    index: string;
    title: string;
    subtitle: string;
    icon: ReactNode;
    items: string[];
};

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
            />

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                className="mb-12 grid grid-cols-2 gap-6 text-center sm:mb-14 sm:grid-cols-4"
            >
                {stats.map((stat) => (
                    <motion.div key={stat.label} variants={fadeUp}>
                        <div className="mb-2 flex justify-center text-xl text-indigo-600">
                            {stat.icon}
                        </div>
                        <p className="text-3xl font-semibold text-slate-950">{stat.value}</p>
                        <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mx-auto mb-12 max-w-3xl rounded-2xl border border-slate-900/10 bg-white/80 p-4 sm:mb-14 sm:p-6"
            >
                <h3 className="mb-5 text-center text-lg font-semibold text-indigo-700">
                    System Flow
                </h3>

                <div className="mx-auto flex max-w-sm flex-wrap items-center justify-center gap-2 text-xs text-slate-600 sm:max-w-none sm:flex-nowrap sm:gap-3 sm:text-sm">
                    {systemFlow.map((node, index) => {
                        const isActive = node.name === activeNode;
                        return (
                            <div key={node.name} className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveNode(node.name)}
                                    onMouseEnter={() => setActiveNode(node.name)}
                                    className={`rounded-xl border px-3 py-2 font-semibold transition sm:min-w-24 sm:px-4 ${
                                        isActive
                                            ? "border-indigo-500 bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                                            : "border-slate-900/10 bg-slate-100 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                                    }`}
                                >
                                    {node.name}
                                </button>

                                {index < systemFlow.length - 1 && (
                                    <FaArrowRight className="text-indigo-600/80" />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="mt-4 rounded-xl border border-indigo-200/70 bg-indigo-50/70 px-4 py-3 text-center text-xs leading-relaxed text-slate-700 sm:text-sm">
                    <span className="font-bold text-indigo-700">{activeLayer.name}: </span>
                    {activeLayer.detail}
                </div>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
                {cards.map((card) => (
                    <SystemCard key={card.title} {...card} />
                ))}
            </div>
        </SectionWrapper>
    );
}

function SystemCard({ index, title, subtitle, icon, items }: SystemCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="gsap-card group relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white/80 p-5 transition duration-300 sm:p-6"
        >
            <div className="absolute inset-0 bg-indigo-500/10 opacity-0 blur-xl transition duration-500 group-hover:opacity-100" />

            <div className="absolute right-4 top-4 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                {index}
            </div>

            <div className="relative">
                <div className="mb-3 flex items-center gap-3 text-indigo-700">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500/15 text-sm">
                        {icon}
                    </span>
                    <h3 className="pr-12 text-xl font-semibold">{title}</h3>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-slate-500">
                    {subtitle}
                </p>

                <ul className="space-y-3 text-sm text-slate-700">
                    {items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/10 text-xs text-emerald-700">
                                <FaCheck />
                            </span>
                            <span className="leading-relaxed">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
}
