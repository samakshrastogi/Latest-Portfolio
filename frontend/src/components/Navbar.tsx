import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Download, Mail, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import logo from "../assets/logo.png";

const navItems = [
    { label: "Home", id: "hero" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Systems", id: "systems" },
    { label: "Certificates", id: "certificates" },
    { label: "Contact", id: "contact" },
];

const profileActions = [
    { label: "GitHub", href: "https://github.com/samakshrastogi", icon: FaGithub },
    { label: "LinkedIn", href: "https://linkedin.com/in/samaksh-rastogi-9638b9254", icon: FaLinkedin },
    { label: "Email", href: "mailto:samakshrastogi885@gmail.com", icon: Mail },
];

export default function Navbar() {
    const [active, setActive] = useState("hero");
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [nearFooter, setNearFooter] = useState(false);

    useEffect(() => {
        const update = () => {
            setScrolled(window.scrollY > 12);
            const distFromBottom =
                document.documentElement.scrollHeight - (window.innerHeight + window.scrollY);
            setNearFooter(distFromBottom < 84);
            for (const item of navItems) {
                const section = document.getElementById(item.id);
                if (!section) continue;
                const rect = section.getBoundingClientRect();
                if (rect.top <= 130 && rect.bottom >= 130) setActive(item.id);
            }
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    const scrollTo = (id: string) => {
        const section = document.getElementById(id);
        if (!section) return;
        window.dispatchEvent(new CustomEvent("portfolio:scroll-to", { detail: { id } }));
        setOpen(false);
    };

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${
                    scrolled
                        ? "border-slate-900/10 bg-white/92 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-lg"
                        : "border-slate-900/5 bg-white/80 backdrop-blur-md"
                }`}
            >
                <div className="flex h-14 w-full items-center gap-3 px-4 sm:px-6">
                    <button
                        type="button"
                        onClick={() => scrollTo("hero")}
                        className="flex min-w-fit items-center gap-2.5"
                        aria-label="Go to portfolio home"
                    >
                        <img src={logo} alt="" className="h-8 w-8 rounded-lg object-cover shadow-xs" />
                        <span className="hidden items-center gap-2 text-sm font-black tracking-tight text-slate-950 sm:flex">
                            Samaksh Rastogi
                            <span
                                title="Available for roles"
                                className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"
                            />
                        </span>
                    </button>

                    <nav
                        className="mx-auto hidden items-center rounded-xl border border-slate-900/10 bg-slate-50/90 p-0.5 lg:flex"
                        aria-label="Portfolio sections"
                    >
                        {navItems.map((item) => (
                            <button
                                type="button"
                                key={item.id}
                                onClick={() => scrollTo(item.id)}
                                className={`relative rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                                    active === item.id ? "text-white" : "text-slate-600 hover:text-slate-950"
                                }`}
                            >
                                {active === item.id && (
                                    <motion.span
                                        layoutId="active-nav-pill"
                                        transition={{ type: "spring", stiffness: 450, damping: 34 }}
                                        className="absolute inset-0 rounded-lg bg-slate-950 shadow-xs"
                                    />
                                )}
                                <span className="relative z-10">{item.label}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="ml-auto flex items-center gap-2 lg:ml-0">
                        <a
                            href="/Samaksh_Rastogi_FlowCV_Resume_2026-12-27.pdf"
                            download="Samaksh_Rastogi_Resume.pdf"
                            className="hidden items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-black text-white shadow-xs transition hover:bg-indigo-600 md:inline-flex"
                        >
                            <Download size={14} /> Resume
                        </a>
                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-slate-900/10 bg-white text-slate-700 shadow-xs lg:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu size={18} />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {open ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-950/30 p-3 backdrop-blur-md lg:hidden"
                        onClick={() => setOpen(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -16, scale: 0.98 }}
                            onClick={(event) => event.stopPropagation()}
                            className="mx-auto max-w-md rounded-3xl border border-slate-900/10 bg-white p-4 shadow-2xl"
                        >
                            <div className="flex items-center justify-between px-2 py-1">
                                <div className="flex items-center gap-2.5">
                                    <img src={logo} alt="" className="h-8 w-8 rounded-lg object-cover" />
                                    <span className="font-black text-slate-950">Samaksh Rastogi</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-slate-600"
                                    aria-label="Close navigation"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <nav className="mt-3 grid gap-1" aria-label="Mobile portfolio sections">
                                {navItems.map((item) => (
                                    <button
                                        type="button"
                                        key={item.id}
                                        onClick={() => scrollTo(item.id)}
                                        className={`rounded-xl px-4 py-2.5 text-left text-sm font-bold ${
                                            active === item.id ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-100"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </nav>
                            <a
                                href="/Samaksh_Rastogi_FlowCV_Resume_2026-12-27.pdf"
                                download="Samaksh_Rastogi_Resume.pdf"
                                onClick={() => setOpen(false)}
                                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-black text-white shadow-xs transition hover:bg-indigo-600"
                            >
                                <Download size={14} /> Download Resume
                            </a>
                            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-900/10 pt-3">
                                {profileActions.map((action) => (
                                    <a
                                        key={action.label}
                                        href={action.href}
                                        target={action.href.startsWith("http") ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-50 px-2 py-2.5 text-xs font-bold text-indigo-700"
                                    >
                                        <action.icon size={14} /> {action.label}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                ) : null}
            </AnimatePresence>

            {/* Clean Back-to-Top button (auto-hides at footer so it never clashes with Footer's Top button) */}
            <AnimatePresence>
                {scrolled && !nearFooter && (
                    <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.85, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: 8 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        aria-label="Scroll to top"
                        className="fixed bottom-5 right-5 z-40 grid h-10 w-10 place-items-center rounded-full border border-slate-900/10 bg-slate-950 text-white shadow-lg transition hover:bg-indigo-600"
                    >
                        <ArrowUp size={17} />
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
}
