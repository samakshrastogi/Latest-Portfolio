import { ExternalLink, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const footerLinks = [
    { label: "SK Hub", href: "https://sk-hub.in", external: true },
    { label: "GitHub", href: "https://github.com/samakshrastogi", external: true, icon: FaGithub },
    { label: "LinkedIn", href: "https://linkedin.com/in/samaksh-rastogi-9638b9254", external: true, icon: FaLinkedin },
    { label: "Email", href: "mailto:samakshrastogi885@gmail.com", external: false, icon: Mail },
];

export default function Footer() {
    return (
        <footer className="relative z-10 border-t border-slate-900/10 bg-white/70 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-600 sm:flex-row sm:px-6 md:px-8">
                <div className="text-center sm:text-left">
                    <p className="font-semibold text-slate-900">
                        © {new Date().getFullYear()} Samaksh Rastogi
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                        Built with React 19, TypeScript &amp; Tailwind CSS · Gurugram, India
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                    {footerLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/85 px-3 py-1.5 font-semibold text-slate-700 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                                {Icon ? <Icon size={13} /> : <ExternalLink size={12} />}
                                {link.label}
                            </a>
                        );
                    })}
                </div>
            </div>
        </footer>
    );
}
