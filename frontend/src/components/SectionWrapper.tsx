import type { ReactNode } from "react";

type Variant = "default" | "indigo" | "purple";

interface SectionWrapperProps {
    children: ReactNode;
    variant?: Variant;
    id?: string;
}

const variants = {
    default: "border-slate-900/10 bg-white/95",
    indigo: "border-indigo-200/80 bg-linear-to-br from-white via-indigo-50/55 to-cyan-50/45",
    purple: "border-violet-200/80 bg-linear-to-br from-white via-violet-50/50 to-fuchsia-50/35",
};

export default function SectionWrapper({ children, variant = "default", id }: SectionWrapperProps) {
    return (
        <section id={id} className="relative scroll-mt-20 px-2 pb-5 pt-2 sm:px-4 sm:pb-7 sm:pt-3">
            <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-slate-900/10 to-transparent" />
            <div
                className={`relative w-full overflow-hidden rounded-2xl border p-3.5 shadow-[0_12px_36px_rgba(15,23,42,0.05)] transition-colors duration-500 sm:rounded-[1.75rem] sm:p-5 md:p-6 ${variants[variant]}`}
                style={{ borderColor: "var(--season-border)" }}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-75"
                    style={{
                        background:
                            "radial-gradient(circle at 96% 4%, var(--season-tint), transparent 42%)",
                    }}
                />
                <div className="relative z-10">{children}</div>
            </div>
        </section>
    );
}
