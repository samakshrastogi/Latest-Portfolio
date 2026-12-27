import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeaderProps = {
    eyebrow?: string;
    icon?: ReactNode;
    title: string;
    subtitle: string;
    className?: string;
};

export default function SectionHeader({
    eyebrow,
    icon,
    title,
    subtitle,
    className = "mb-10 sm:mb-14",
}: SectionHeaderProps) {
    return (
        <div className={`text-center ${className}`}>
            {eyebrow ? (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700"
                >
                    {icon}
                    {eyebrow}
                </motion.span>
            ) : null}

            <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`${eyebrow ? "mt-3" : ""} bg-linear-to-r from-slate-950 via-indigo-950 to-slate-600 bg-clip-text text-3xl font-black leading-tight text-transparent sm:text-4xl md:text-5xl`}
            >
                {title}
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.06 }}
                className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base"
            >
                {subtitle}
            </motion.p>
        </div>
    );
}
