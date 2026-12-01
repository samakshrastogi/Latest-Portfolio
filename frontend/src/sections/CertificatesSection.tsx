import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { certificates, type Certificate, type CertificateCategory } from "../lib/constants";

type FilterOption = "All" | CertificateCategory;

const filters: FilterOption[] = [
    "All",
    "Technical & Training",
    "Competitions",
    "Leadership & Events",
];

export default function CertificatesSection() {
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const visibleCertificates =
        activeFilter === "All"
            ? certificates
            : certificates.filter((cert) => cert.category === activeFilter);

    const selectedCert: Certificate | null =
        selectedIndex !== null ? visibleCertificates[selectedIndex] ?? null : null;

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedIndex(null);
            if (e.key === "ArrowRight") {
                setSelectedIndex((prev) =>
                    prev === null ? null : (prev + 1) % visibleCertificates.length
                );
            }
            if (e.key === "ArrowLeft") {
                setSelectedIndex((prev) =>
                    prev === null
                        ? null
                        : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
                );
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedIndex, visibleCertificates.length]);

    const handleFilterChange = (filter: FilterOption) => {
        setActiveFilter(filter);
        setSelectedIndex(null);
    };

    return (
        <SectionWrapper id="certificates" variant="default">
            <div className="mb-8 text-center sm:mb-10">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700"
                >
                    <Award size={13} /> Credentials & Achievements
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-3 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-600 bg-clip-text text-3xl font-black text-transparent sm:text-4xl md:text-5xl"
                >
                    Certificates
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 }}
                    className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm"
                >
                    Industrial training, hackathons, technical competitions, and campus leadership recognitions.
                </motion.p>

                {/* Filter Tabs */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                    {filters.map((filter) => {
                        const isActive = activeFilter === filter;
                        return (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => handleFilterChange(filter)}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                                    isActive
                                        ? "bg-slate-950 text-white shadow-md"
                                        : "border border-slate-900/10 bg-white/80 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                                }`}
                            >
                                {filter}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Certificates Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCertificates.map((cert, index) => (
                    <motion.article
                        key={cert.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        whileHover={{ y: -4 }}
                        onClick={() => setSelectedIndex(index)}
                        className="gsap-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white/85 shadow-sm transition-shadow hover:border-indigo-200 hover:shadow-[0_18px_50px_rgba(79,70,229,0.12)]"
                    >
                        <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                            <img
                                src={cert.image}
                                alt={cert.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                            {cert.badge && (
                                <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                                    {cert.badge}
                                </span>
                            )}
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
                                <Expand size={12} /> View
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col p-4">
                            <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                                <span className="truncate">{cert.category}</span>
                                <span className="shrink-0 text-slate-400">{cert.date}</span>
                            </div>
                            <h3 className="mt-1.5 text-sm font-black leading-snug text-slate-950 group-hover:text-indigo-700 sm:text-base">
                                {cert.title}
                            </h3>
                            <p className="mt-1 text-xs font-medium text-slate-500">{cert.issuer}</p>
                            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                                {cert.description}
                            </p>
                        </div>
                    </motion.article>
                ))}
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedCert && selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedIndex(null)}
                        className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 12 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6">
                                <div className="min-w-0 pr-4">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                                        {selectedCert.category} · {selectedCert.date}
                                    </p>
                                    <h3 className="truncate text-sm font-black text-slate-950 sm:text-lg">
                                        {selectedCert.title}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedIndex(null)}
                                    aria-label="Close certificate preview"
                                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-950"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="relative flex max-h-[72vh] items-center justify-center bg-slate-900/95 p-2 sm:p-4">
                                <img
                                    src={selectedCert.image}
                                    alt={selectedCert.title}
                                    className="max-h-[66vh] w-auto rounded-lg object-contain shadow-lg"
                                />

                                {visibleCertificates.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            aria-label="Previous certificate"
                                            onClick={() =>
                                                setSelectedIndex(
                                                    (selectedIndex - 1 + visibleCertificates.length) %
                                                        visibleCertificates.length
                                                )
                                            }
                                            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:bg-white"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button
                                            type="button"
                                            aria-label="Next certificate"
                                            onClick={() =>
                                                setSelectedIndex(
                                                    (selectedIndex + 1) % visibleCertificates.length
                                                )
                                            }
                                            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:bg-white"
                                        >
                                            <ChevronRight size={20} />
                                        </button>
                                    </>
                                )}
                            </div>

                            <div className="flex flex-col gap-1 bg-slate-50 px-4 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                                <span className="font-semibold text-slate-800">{selectedCert.issuer}</span>
                                <span>{selectedCert.description}</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </SectionWrapper>
    );
}
