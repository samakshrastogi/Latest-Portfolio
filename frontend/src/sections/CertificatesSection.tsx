import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Building2, Calendar, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeader from "../components/SectionHeader";
import { certificates, type Certificate, type CertificateCategory } from "../lib/constants";

type FilterOption = "All" | CertificateCategory;

const filters: FilterOption[] = [
    "All",
    "Cloud, AI & Industry",
    "Technical & Training",
    "Competitions",
    "Leadership & Events",
];

const INITIAL_VISIBLE = 10;

const FEATURED_IDS = [
    "aws-academy-cloud-foundations",
    "nptel-machine-learning",
    "cisco-cybersecurity-essentials",
    "nokia-intro-ai",
];

export default function CertificatesSection() {
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [showAll, setShowAll] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const sortedCertificates = [...certificates].sort((a, b) =>
        b.issuedAt.localeCompare(a.issuedAt)
    );

    const featuredCertificates = sortedCertificates
        .filter((cert) => FEATURED_IDS.some((key) => cert.image.includes(key)))
        .slice(0, 4);

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredCertificates = sortedCertificates.filter((cert) => {
        const matchesCat = activeFilter === "All" || cert.category === activeFilter;
        const matchesSearch =
            !normalizedQuery ||
            cert.title.toLowerCase().includes(normalizedQuery) ||
            cert.issuer.toLowerCase().includes(normalizedQuery) ||
            cert.category.toLowerCase().includes(normalizedQuery);
        return matchesCat && matchesSearch;
    });

    const visibleCertificates =
        activeFilter === "All" && !normalizedQuery && !showAll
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
            <div className="mb-4 text-center sm:mb-5">
                <SectionHeader
                    eyebrow="Credentials & Achievements"
                    icon={<Award size={12} />}
                    title="Certificates"
                    subtitle="Industrial training, hackathons, technical competitions, and campus leadership recognitions."
                    className="mb-0"
                />

                {/* Featured Top 4 Industry Credentials */}
                {featuredCertificates.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 gap-2 text-left sm:grid-cols-2 lg:grid-cols-4">
                        {featuredCertificates.map((cert) => {
                            const targetIdx = filteredCertificates.findIndex((c) => c.id === cert.id);
                            return (
                                <button
                                    type="button"
                                    key={`feat-${cert.id}`}
                                    onClick={() => {
                                        if (targetIdx >= 0) setSelectedIndex(targetIdx);
                                    }}
                                    className="flex items-center gap-2.5 rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-2 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-white hover:shadow-sm"
                                >
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="h-10 w-14 shrink-0 rounded-md border border-slate-900/10 bg-white object-contain p-0.5"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-xs font-black text-slate-950">{cert.title}</p>
                                        <p className="truncate text-[10px] font-medium text-slate-500">{cert.issuer}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Filter Tabs + Quick Search */}
                <div className="mt-3.5 flex flex-col items-center justify-between gap-2.5 lg:flex-row">
                    <div className="flex flex-wrap items-center justify-center gap-2">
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
                                            ? "bg-slate-950 text-white shadow-sm"
                                            : "border border-slate-900/10 bg-white/85 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                                    }`}
                                >
                                    <span>{filter}</span>
                                    <span
                                        className={`rounded-full px-1.5 text-[10px] ${
                                            isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full lg:w-64">
                        <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search issuer or title…"
                            aria-label="Search certificates"
                            className="w-full rounded-full border border-slate-900/10 bg-white py-1.5 pl-9 pr-8 text-xs font-medium text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear certificate search"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X size={12} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Equal-Row 5-Column Certificates Grid */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {visibleCertificates.map((cert, index) => (
                    <motion.article
                        key={cert.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        whileHover={{ y: -2 }}
                        onClick={() => setSelectedIndex(index)}
                        className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-900/10 bg-white shadow-xs transition hover:border-indigo-300 hover:shadow-md"
                    >
                        <div className="relative bg-slate-50/80 p-1.5 pb-0">
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg border border-b-0 border-slate-900/10 bg-white">
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    loading="lazy"
                                    className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                                />
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between border-t border-slate-900/5 p-2.5">
                            <h3 className="line-clamp-2 text-[11.5px] font-black leading-snug text-slate-950 transition-colors group-hover:text-indigo-700">
                                {cert.title}
                            </h3>
                            <div className="mt-1.5 flex items-center justify-between gap-2 text-[9.5px] text-slate-500">
                                <span className="flex min-w-0 items-center gap-1 font-medium">
                                    <Building2 size={10} className="shrink-0 text-slate-400" />
                                    <span className="truncate">{cert.issuer}</span>
                                </span>
                                <span className="inline-flex shrink-0 items-center gap-1 font-bold text-slate-400">
                                    <Calendar size={9} /> {cert.date}
                                </span>
                            </div>
                        </div>
                    </motion.article>
                ))}
            </div>

            {activeFilter === "All" && !normalizedQuery && filteredCertificates.length > INITIAL_VISIBLE && (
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

                                    <div className="relative flex min-h-0 flex-1 items-center justify-center bg-slate-100 p-3 sm:p-5">
                                        <img
                                            src={selectedCert.image}
                                            alt={selectedCert.title}
                                            className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-xl"
                                        />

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
