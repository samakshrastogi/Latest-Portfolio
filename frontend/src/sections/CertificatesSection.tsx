import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Building2, Calendar, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { certificates, type Certificate, type CertificateCategory } from "../lib/constants";

type FilterOption = "All" | CertificateCategory;

const filters: FilterOption[] = [
    "All",
    "Cloud, AI & Industry",
    "Technical & Training",
    "Competitions",
    "Leadership & Events",
];

const INITIAL_VISIBLE = 6;

export default function CertificatesSection() {
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
    const [showAll, setShowAll] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const sortedCertificates = [...certificates].sort((a, b) =>
        b.issuedAt.localeCompare(a.issuedAt)
    );

    const filteredCertificates =
        activeFilter === "All"
            ? sortedCertificates
            : sortedCertificates.filter((cert) => cert.category === activeFilter);

    const visibleCertificates =
        activeFilter === "All" && !showAll
            ? filteredCertificates.slice(0, INITIAL_VISIBLE)
            : filteredCertificates;

    const selectedCert: Certificate | null =
        selectedIndex !== null ? filteredCertificates[selectedIndex] ?? null : null;

    useEffect(() => {
        if (selectedIndex === null) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedIndex(null);
            if (e.key === "ArrowRight") {
                setSelectedIndex((prev) =>
                    prev === null ? null : (prev + 1) % filteredCertificates.length
                );
            }
            if (e.key === "ArrowLeft") {
                setSelectedIndex((prev) =>
                    prev === null
                        ? null
                        : (prev - 1 + filteredCertificates.length) % filteredCertificates.length
                );
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [selectedIndex, filteredCertificates.length]);

    const handleFilterChange = (filter: FilterOption) => {
        setActiveFilter(filter);
        setSelectedIndex(null);
    };

    const getCategoryCount = (filter: FilterOption) =>
        filter === "All"
            ? certificates.length
            : certificates.filter((c) => c.category === filter).length;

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
                        const count = getCategoryCount(filter);
                        return (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => handleFilterChange(filter)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                                    isActive
                                        ? "bg-slate-950 text-white shadow-md"
                                        : "border border-slate-900/10 bg-white/85 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                                }`}
                            >
                                <span>{filter}</span>
                                <span
                                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                                        isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-slate-100 text-slate-500"
                                    }`}
                                >
                                    {count}
                                </span>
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
                        className="gsap-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:shadow-[0_18px_50px_rgba(79,70,229,0.12)]"
                    >
                        {/* Framed Certificate Preview */}
                        <div className="relative bg-gradient-to-br from-slate-100 via-slate-50 to-indigo-50/40 p-2.5 pb-0">
                            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-t-xl border border-b-0 border-slate-900/10 bg-white shadow-inner">
                                {cert.image.toLowerCase().endsWith(".pdf") ? (
                                    <iframe
                                        src={`${cert.image}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                        title={cert.title}
                                        loading="lazy"
                                        className="pointer-events-none h-full w-full border-0 bg-white"
                                    />
                                ) : (
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                    />
                                )}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                {cert.badge && (
                                    <span className="absolute left-2.5 top-2.5 rounded-full border border-white/30 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                                        {cert.badge}
                                    </span>
                                )}
                                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-900 opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
                                    <Expand size={12} /> Inspect
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col border-t border-slate-900/5 p-4">
                            <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                                <span className="truncate text-indigo-700">{cert.category}</span>
                                <span className="inline-flex shrink-0 items-center gap-1 text-slate-400">
                                    <Calendar size={10} /> {cert.date}
                                </span>
                            </div>
                            <h3 className="mt-1.5 text-sm font-black leading-snug text-slate-950 transition-colors group-hover:text-indigo-700 sm:text-base">
                                {cert.title}
                            </h3>
                            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                <Building2 size={12} className="shrink-0 text-slate-400" />
                                <span className="truncate">{cert.issuer}</span>
                            </p>
                            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                                {cert.description}
                            </p>
                        </div>
                    </motion.article>
                ))}
            </div>

            {activeFilter === "All" && filteredCertificates.length > INITIAL_VISIBLE && (
                <div className="mt-8 text-center">
                    <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-900/10 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                        {showAll
                            ? "Show fewer certificates"
                            : `View all ${filteredCertificates.length} certificates`}
                    </button>
                </div>
            )}

            {/* Portal Lightbox Modal (renders at document.body to stay above fixed Navbar & SectionWrapper) */}
            {typeof document !== "undefined" &&
                createPortal(
                    <AnimatePresence>
                        {selectedCert && selectedIndex !== null && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedIndex(null)}
                                className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
                                >
                                    <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                                                <span>{selectedCert.category}</span>
                                                <span className="text-slate-300">•</span>
                                                <span className="text-slate-500">{selectedCert.date}</span>
                                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                                                    {selectedIndex + 1} / {filteredCertificates.length}
                                                </span>
                                            </div>
                                            <h3 className="mt-0.5 truncate text-sm font-black text-slate-950 sm:text-lg">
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

                                    <div className="relative flex min-h-0 flex-1 items-center justify-center bg-slate-900 p-3 sm:p-5">
                                        {selectedCert.image.toLowerCase().endsWith(".pdf") ? (
                                            <iframe
                                                src={selectedCert.image}
                                                title={selectedCert.title}
                                                className="h-[68vh] w-full rounded-lg border-0 bg-white shadow-2xl"
                                            />
                                        ) : (
                                            <img
                                                src={selectedCert.image}
                                                alt={selectedCert.title}
                                                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                                            />
                                        )}

                                        {filteredCertificates.length > 1 && (
                                            <>
                                                <button
                                                    type="button"
                                                    aria-label="Previous certificate"
                                                    onClick={() =>
                                                        setSelectedIndex(
                                                            (selectedIndex - 1 + filteredCertificates.length) %
                                                                filteredCertificates.length
                                                        )
                                                    }
                                                    className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-slate-900 shadow-lg transition hover:scale-105 hover:bg-white"
                                                >
                                                    <ChevronLeft size={20} />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Next certificate"
                                                    onClick={() =>
                                                        setSelectedIndex(
                                                            (selectedIndex + 1) % filteredCertificates.length
                                                        )
                                                    }
                                                    className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-slate-900 shadow-lg transition hover:scale-105 hover:bg-white"
                                                >
                                                    <ChevronRight size={20} />
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1 border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                                        <span className="font-bold text-slate-800">{selectedCert.issuer}</span>
                                        <span>{selectedCert.description}</span>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
        </SectionWrapper>
    );
}
