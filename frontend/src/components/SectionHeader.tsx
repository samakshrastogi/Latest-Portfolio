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
    title,
    subtitle,
    className = "mb-5 sm:mb-6",
}: SectionHeaderProps) {
    return (
        <div className={`text-center ${className}`}>
            <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-linear-to-r from-slate-950 via-indigo-950 to-slate-600 bg-clip-text text-2xl font-black leading-tight text-transparent sm:text-3xl md:text-4xl"
            >
                {title}
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm"
            >
                {subtitle}
            </motion.p>
        </div>
    );
}
