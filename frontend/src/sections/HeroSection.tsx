import { motion } from "framer-motion";
import MagneticButton from "../components/MagneticButton";
import { ChevronDown, Download } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import {
    SiReact,
    SiDjango,
    SiMongodb,
    SiPython,
    SiTypescript,
    SiNextdotjs,
} from "react-icons/si";
import { FaServer, FaChartLine } from "react-icons/fa";
import { TbBrain } from "react-icons/tb";

const techStack = [
    { name: "Python", icon: <SiPython /> },
    { name: "Django / DRF", icon: <SiDjango /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "Next.js 16", icon: <SiNextdotjs /> },
    { name: "React", icon: <SiReact /> },
    { name: "MongoDB", icon: <SiMongodb /> },
];

export default function HeroSection() {
    const scrollToProjects = () => {
        const el = document.getElementById("projects");
        if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <section
            id="hero"
            className="relative flex min-h-screen w-full items-center overflow-x-hidden px-3.5 pb-10 pt-22 sm:px-6 md:px-8 md:pt-28"
        >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10 blur-3xl" />

            <div className="relative z-20 mx-auto grid w-full min-w-0 items-center gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:gap-16">
                <div data-gsap-hero className="order-2 min-w-0 w-full max-w-3xl text-left lg:order-1">
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-500 bg-clip-text pb-2 text-4xl font-bold leading-[1.12] text-transparent sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        Samaksh Rastogi
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-5 text-xl font-medium text-indigo-600 sm:text-2xl md:text-3xl"
                    >
                        <TypeAnimation
                            sequence={[
                                "Software Engineer",
                                2000,
                                "Full Stack & Backend Developer",
                                2000,
                                "Django & REST API Specialist",
                                2000,
                                "AI Workflows & Automation Builder",
                                2000,
                            ]}
                            speed={50}
                            repeat={Infinity}
                        />
                    </motion.div>

                    <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
                        Software Engineer with enterprise backend experience at Nokia, delivering scalable REST APIs, secure authentication, automated workflows, and AI-driven platforms.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
                        {techStack.map((tech) => (
                            <div
                                key={tech.name}
                                className="flex min-w-0 items-center justify-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/85 px-2.5 py-2 text-xs text-slate-700 transition hover:scale-[1.03] hover:border-indigo-400/40 hover:bg-indigo-500/10 sm:justify-start sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm"
                            >
                                <span className="shrink-0 text-sm text-indigo-600 sm:text-base">
                                    {tech.icon}
                                </span>
                                <span className="truncate">
                                    {tech.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 flex items-start gap-2.5 text-xs text-emerald-700 sm:mt-6 sm:items-center sm:gap-3 sm:text-base">
                        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 animate-pulse sm:mt-0"></span>
                        <span className="min-w-0 leading-relaxed">
                            Currently building: SK Hub (AI-Powered Full-Stack SaaS Platform)
                        </span>
                    </div>

                    <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                        <MagneticButton className="col-span-2 min-w-0 sm:col-span-1 sm:flex-none">
                            <button
                                onClick={scrollToProjects}
                                className="w-full whitespace-nowrap rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:scale-[1.03] sm:rounded-2xl sm:px-8 sm:py-4 sm:text-lg"
                            >
                                Explore My Work
                            </button>
                        </MagneticButton>

                        <a
                            href="/Samaksh_Rastogi_FlowCV_Resume_2026-12-27.pdf"
                            download="Samaksh_Rastogi_Resume.pdf"
                            className="inline-flex min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-900/10 bg-white px-3 py-3 text-center text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 sm:flex-none sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base"
                        >
                            <Download size={17} /> Resume
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex min-w-0 items-center justify-center whitespace-nowrap rounded-xl border border-slate-900/10 bg-white/75 px-3 py-3 text-center text-sm font-medium text-slate-950 transition hover:bg-indigo-50 sm:flex-none sm:rounded-2xl sm:px-8 sm:py-4 sm:text-lg"
                        >
                            Get In Touch
                        </a>
                    </div>

                    <div className="mt-8 grid gap-2.5 sm:mt-12 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                        <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-900/10 bg-white/80 px-3.5 py-2.5 sm:px-4 sm:py-3">
                            <TbBrain className="shrink-0 text-sm text-violet-600" />
                            <span className="truncate text-xs text-slate-600 sm:text-sm">
                                11 Mos Nokia Experience
                            </span>
                        </div>

                        <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-900/10 bg-white/80 px-3.5 py-2.5 sm:px-4 sm:py-3">
                            <FaServer className="shrink-0 text-sm text-indigo-600" />
                            <span className="truncate text-xs text-slate-600 sm:text-sm">
                                100+ Backend Endpoints
                            </span>
                        </div>

                        <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-900/10 bg-white/80 px-3.5 py-2.5 sm:px-4 sm:py-3">
                            <FaChartLine className="shrink-0 text-sm text-emerald-600" />
                            <span className="truncate text-xs text-slate-600 sm:text-sm">
                                AI Workspaces & Automation
                            </span>
                        </div>
                    </div>
                </div>

                <div className="order-1 flex min-w-0 justify-center lg:order-2 lg:justify-center">
                    <ProfileImage />
                </div>
            </div>

            <a
                href="#skills"
                aria-label="Scroll to skills section"
                className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 transition hover:text-indigo-600 lg:flex"
            >
                <span>Scroll</span>
                <ChevronDown size={16} className="animate-bounce" />
            </a>
        </section>
    );
}

function ProfileImage() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex w-full max-w-[300px] flex-col items-center sm:max-w-[380px] lg:max-w-[430px]"
        >
            {/* Ambient Glow */}
            <div className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-cyan-300/30 via-indigo-300/25 to-fuchsia-300/25 blur-2xl" />

            {/* Floating Recruiter Badges (sm+) */}
            <div className="hidden md:flex absolute -left-3 lg:-left-5 top-8 z-20 items-center gap-2 rounded-2xl border border-slate-900/10 bg-white/95 px-3.5 py-2 text-xs font-extrabold text-slate-800 shadow-[0_14px_35px_rgba(15,23,42,0.12)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Ex-Nokia Intern
            </div>

            <div className="hidden md:flex absolute -right-2 lg:-right-4 top-20 z-20 items-center gap-2 rounded-2xl border border-indigo-200/80 bg-slate-950 px-3.5 py-2 text-xs font-bold text-white shadow-[0_14px_35px_rgba(15,23,42,0.2)]">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Python · Next.js
            </div>

            {/* Gradient Ring Developer Card */}
            <div className="group relative z-10 w-full rounded-[2.25rem] bg-gradient-to-br from-cyan-400/50 via-indigo-500/45 to-violet-500/50 p-[2px] shadow-[0_28px_80px_rgba(79,70,229,0.18)] transition-transform duration-300 hover:-translate-y-1">
                <div className="overflow-hidden rounded-[2.15rem] bg-white/95 p-3 backdrop-blur-xl sm:p-4">
                    <div className="relative aspect-square w-full overflow-hidden rounded-[1.65rem] border border-slate-900/10 bg-slate-100">
                        <img
                            src="/images/profile.png"
                            alt="Samaksh Rastogi"
                            fetchPriority="high"
                            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                        />
                        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-slate-900/10 bg-white/95 px-3.5 py-1.5 text-[11px] font-black text-slate-800 shadow-lg backdrop-blur-md sm:text-xs">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            Building SK Hub
                        </div>
                    </div>

                    {/* Developer Quick Strip */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-900/5 bg-slate-50/90 px-3 py-2 text-[11px] font-bold text-slate-600">
                        <span>Gurugram, IN</span>
                        <span className="text-slate-300">•</span>
                        <span>B.Tech IT &apos;26</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-emerald-700">Available for Roles</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
