import { ArrowUp, ExternalLink, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const quickNav = [
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Systems", id: "systems" },
    { label: "Certificates", id: "certificates" },
    { label: "Contact", id: "contact" },
];

const socialLinks = [
    { label: "SK Hub", href: "https://sk-hub.in", external: true, icon: ExternalLink },
    { label: "GitHub", href: "https://github.com/samakshrastogi", external: true, icon: FaGithub },
    { label: "LinkedIn", href: "https://linkedin.com/in/samaksh-rastogi-9638b9254", external: true, icon: FaLinkedin },
    { label: "Email", href: "mailto:samakshrastogi885@gmail.com", external: false, icon: Mail },
];

export default function Footer() {
    const scrollTo = (id: string) => {
        const section = document.getElementById(id);
        if (!section) return;
        const y = section.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: y, behavior: "smooth" });
    };

    return (
        <footer className="relative z-10 border-t border-slate-900/10 bg-white/90">
            <div className="flex w-full flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-600 lg:flex-row sm:px-6 md:px-8">
                {/* LEFT: Brand + Copyright */}
                <div className="flex items-center gap-2.5 text-center sm:text-left">
                    <img
                        src="/images/sk-hub-icon.png"
                        alt=""
                        className="h-6 w-6 rounded-md bg-white object-contain p-0.5 border border-slate-900/10"
                    />
                    <span className="font-bold text-slate-900">
                        © {new Date().getFullYear()} Samaksh Rastogi
                    </span>
                    <span className="hidden text-slate-400 sm:inline">· Gurugram, India</span>
                </div>

                {/* CENTER: Quick Section Links */}
                <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold text-slate-500">
                    {quickNav.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollTo(item.id)}
                            className="transition hover:text-indigo-700"
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* RIGHT: Social Links + Top */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {socialLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                aria-label={link.label}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                                <Icon size={14} />
                            </a>
                        );
                    })}
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        aria-label="Scroll to top"
                        className="season-primary-bg ml-1 inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold text-white transition hover:brightness-110"
                    >
                        <ArrowUp size={13} /> Top
                    </button>
                </div>
            </div>
        </footer>
    );
}
