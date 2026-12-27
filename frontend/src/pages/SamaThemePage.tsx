import { ArrowLeft, Calendar, Check, EyeOff, Sparkles } from "lucide-react";
import {
    detectAutoSeasonalTheme,
    SEASONAL_THEMES,
    type SeasonalPreference,
    type SeasonalThemeConfig,
} from "../lib/seasonalTheme";

interface SamaThemePageProps {
    preference: SeasonalPreference;
    activeTheme: SeasonalThemeConfig | null;
    onSelect: (pref: SeasonalPreference) => void;
    onBack: () => void;
}

const DATE_ORDER: Record<string, number> = {
    "new-year": 1,
    lohri: 2,
    "republic-day": 3,
    holi: 4,
    summer: 5,
    rainy: 6,
    "independence-day": 7,
    diwali: 8,
    chhath: 9,
    winter: 10,
    christmas: 11,
};

export default function SamaThemePage({
    preference,
    activeTheme,
    onSelect,
    onBack,
}: SamaThemePageProps) {
    const autoDetectedId = detectAutoSeasonalTheme();
    const autoTheme = SEASONAL_THEMES.find((t) => t.id === autoDetectedId);
    const orderedThemes = [...SEASONAL_THEMES].sort(
        (a, b) => (DATE_ORDER[a.id] ?? 99) - (DATE_ORDER[b.id] ?? 99)
    );

    return (
        <div className="relative z-10 min-h-screen w-full px-4 py-8 sm:px-6 lg:px-10">
            <div className="w-full">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                            <Sparkles size={12} /> Hidden Theme Control
                        </span>
                        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                            Seasonal &amp; Festival Themes
                        </h1>
                        <p className="mt-1.5 text-sm text-slate-600">
                            Currently active:{" "}
                            <strong className="text-indigo-700">
                                {activeTheme ? activeTheme.name : "Off (Clean Default)"}
                            </strong>{" "}
                            · Mode:{" "}
                            <strong className="text-slate-900">
                                {preference === "auto"
                                    ? `Auto (IST: ${autoTheme?.name ?? autoDetectedId})`
                                    : preference === "off"
                                      ? "Off"
                                      : "Manual Override"}
                            </strong>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-black text-white shadow-md transition hover:bg-indigo-600"
                    >
                        <ArrowLeft size={15} /> Apply &amp; View Portfolio
                    </button>
                </div>

                {/* Mode Cards: Auto & Off */}
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={() => onSelect("auto")}
                        className={`flex items-start justify-between gap-3 rounded-2xl border p-5 text-left transition ${
                            preference === "auto"
                                ? "border-indigo-500 bg-indigo-50/90 shadow-md ring-2 ring-indigo-200"
                                : "border-slate-900/10 bg-white hover:border-indigo-300"
                        }`}
                    >
                        <div>
                            <div className="flex items-center gap-2 text-sm font-black text-slate-950">
                                <Calendar size={16} className="text-indigo-600" />
                                Auto (IST Date-Based)
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                Automatically switches across all 11 festivals and seasons based on the Indian date. Today detects{" "}
                                <strong>{autoTheme?.name}</strong>.
                            </p>
                        </div>
                        {preference === "auto" && (
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-indigo-600 text-white">
                                <Check size={14} />
                            </span>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => onSelect("off")}
                        className={`flex items-start justify-between gap-3 rounded-2xl border p-5 text-left transition ${
                            preference === "off"
                                ? "border-slate-900 bg-slate-100 shadow-md ring-2 ring-slate-300"
                                : "border-slate-900/10 bg-white hover:border-slate-400"
                        }`}
                    >
                        <div>
                            <div className="flex items-center gap-2 text-sm font-black text-slate-950">
                                <EyeOff size={16} className="text-slate-700" />
                                Off (Clean Default)
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                Disables all seasonal overlays, ribbons, and particles for a pure minimalist portfolio view.
                            </p>
                        </div>
                        {preference === "off" && (
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-900 text-white">
                                <Check size={14} />
                            </span>
                        )}
                    </button>
                </div>

                {/* All 11 Theme Cards */}
                <h2 className="mt-10 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                    Manual Preview &amp; Override ({SEASONAL_THEMES.length} Themes)
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {orderedThemes.map((theme) => {
                        const isSelected = preference === theme.id;
                        return (
                            <button
                                type="button"
                                key={theme.id}
                                onClick={() => onSelect(theme.id)}
                                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                                    isSelected
                                        ? "border-indigo-500 bg-white shadow-lg ring-2 ring-indigo-300"
                                        : "border-slate-900/10 bg-white/95 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                                }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-1.5">
                                            {theme.swatch.map((color, idx) => (
                                                <span
                                                    key={`${theme.id}-${idx}`}
                                                    className="h-4 w-4 rounded-full border border-slate-900/10 shadow-xs"
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                        {isSelected ? (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                                <Check size={11} /> Active
                                            </span>
                                        ) : (
                                            <span className="text-[10px] font-semibold text-slate-400">
                                                {theme.windowText}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="mt-3 text-base font-black text-slate-950">
                                        {theme.name}
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                        {theme.description}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                <p className="mt-8 text-center text-xs text-slate-500">
                    Preference is stored locally in this browser (`localStorage`). Bookmark{" "}
                    <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-slate-800">
                        /sama
                    </code>{" "}
                    for quick theme testing.
                </p>
            </div>
        </div>
    );
}
