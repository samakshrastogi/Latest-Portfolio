import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, Check, Copy, Download, ExternalLink, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";

const EMAIL = "samakshrastogi885@gmail.com";

const quickTopics = [
    {
        label: "Full-Time Role",
        subject: "Full-Time Opportunity for Samaksh Rastogi",
    },
    {
        label: "Backend Project",
        subject: "Backend Engineering Discussion",
    },
    {
        label: "Collab / Freelance",
        subject: "Project Collaboration Inquiry",
    },
];

const channels = [
    {
        label: "LinkedIn",
        handle: "in/samaksh-rastogi",
        href: "https://linkedin.com/in/samaksh-rastogi-9638b9254",
        icon: FaLinkedin,
        style: "hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-700",
    },
    {
        label: "GitHub",
        handle: "@samakshrastogi",
        href: "https://github.com/samakshrastogi",
        icon: FaGithub,
        style: "hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950",
    },
];

export default function ContactSection() {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText(EMAIL);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <SectionWrapper id="contact" variant="default">
            <SectionHeader
                eyebrow="Contact"
                icon={<Mail size={12} />}
                title="Let’s Connect"
                subtitle="Open to opportunities where I can contribute to scalable, reliable production systems."
                className="mb-6 sm:mb-8"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-900/10 bg-white shadow-md lg:grid-cols-[0.95fr_1.05fr]"
            >
                {/* LEFT: AVAILABILITY & ROLE CARD */}
                <div className="relative flex flex-col justify-between bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white sm:p-8">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-45"
                        style={{
                            background:
                                "radial-gradient(circle at 18% 12%, rgba(34, 211, 238, 0.35), transparent 45%), radial-gradient(circle at 85% 90%, rgba(99, 102, 241, 0.4), transparent 48%)",
                        }}
                    />

                    <div className="relative">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            Available for Roles · Immediate
                        </span>

                        <h3 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                            Ready to build production software.
                        </h3>
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                            Seeking Software Engineer, Backend, or Full-Stack roles where I can apply 11 months of Nokia experience and ship resilient AI-driven systems.
                        </p>

                        <div className="mt-5 grid grid-cols-3 gap-2">
                            {[
                                { value: "7+", label: "AI Engines" },
                                { value: "11 Mos", label: "Nokia Exp" },
                                { value: "100+", label: "Endpoints" },
                            ].map((s) => (
                                <div
                                    key={s.label}
                                    className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 text-center"
                                >
                                    <p className="text-sm font-black text-white sm:text-base">{s.value}</p>
                                    <p className="text-[9.5px] font-semibold text-slate-300">{s.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 space-y-2 text-xs text-slate-200">
                            <div className="flex items-center gap-2.5">
                                <MapPin size={14} className="shrink-0 text-cyan-300" />
                                <span>Gurugram, India · Open to Remote / Relocation</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <BriefcaseBusiness size={14} className="shrink-0 text-indigo-300" />
                                <span>SDE · Backend (Python/DRF) · Full-Stack (Next.js)</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                        <a
                            href="/Samaksh_Rastogi_FlowCV_Resume_2026-12-27.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-slate-950 shadow-sm transition hover:bg-cyan-300"
                        >
                            <ExternalLink size={14} /> View Resume
                        </a>
                        <a
                            href="/Samaksh_Rastogi_FlowCV_Resume_2026-12-27.pdf"
                            download="Samaksh_Rastogi_Resume.pdf"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-black text-white transition hover:bg-white/20"
                        >
                            <Download size={14} /> Download PDF
                        </a>
                    </div>
                </div>

                {/* RIGHT: DIRECT ACTIONS & CHANNELS */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-indigo-700">
                            Quick Reach
                        </p>

                        {/* PRIMARY EMAIL ROW */}
                        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                            <div className="min-w-0 flex-1 truncate rounded-xl border border-slate-900/10 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 sm:text-sm">
                                {EMAIL}
                            </div>
                            <button
                                type="button"
                                onClick={copyEmail}
                                className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                                    copied
                                        ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                                        : "border-slate-900/10 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                                }`}
                            >
                                {copied ? <Check size={14} /> : <Copy size={14} />}
                                {copied ? "Copied!" : "Copy"}
                            </button>
                        </div>

                        <a
                            href={`mailto:${EMAIL}`}
                            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-black text-white shadow-md shadow-indigo-500/20 transition hover:brightness-110"
                        >
                            <Mail size={16} /> Send Email
                        </a>

                        {/* PRE-FILLED TOPIC STARTERS */}
                        <div className="mt-4">
                            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Quick email starters
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {quickTopics.map((topic) => (
                                    <a
                                        key={topic.label}
                                        href={`mailto:${EMAIL}?subject=${encodeURIComponent(topic.subject)}`}
                                        className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                                    >
                                        {topic.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* LABELED SOCIAL CHANNELS */}
                    <div className="mt-6 grid grid-cols-1 gap-2 border-t border-slate-900/10 pt-5 sm:grid-cols-2">
                        {channels.map((ch) => {
                            const Icon = ch.icon;
                            return (
                                <a
                                    key={ch.label}
                                    href={ch.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex items-center justify-between gap-2 rounded-xl border border-slate-900/10 bg-white px-3.5 py-2.5 text-slate-700 transition ${ch.style}`}
                                >
                                    <span className="flex items-center gap-2.5">
                                        <Icon size={17} />
                                        <span className="text-left">
                                            <span className="block text-xs font-black text-slate-950">{ch.label}</span>
                                            <span className="block text-[10px] font-medium text-slate-500">{ch.handle}</span>
                                        </span>
                                    </span>
                                    <ArrowUpRight size={14} className="shrink-0 opacity-60" />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
