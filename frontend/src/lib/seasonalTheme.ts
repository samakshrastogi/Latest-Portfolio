export type SeasonalThemeId =
    | "new-year"
    | "lohri"
    | "makar-sankranti"
    | "republic-day"
    | "vasant-panchami"
    | "holi"
    | "baisakhi"
    | "eid"
    | "summer"
    | "rainy"
    | "independence-day"
    | "raksha-bandhan"
    | "janmashtami"
    | "ganesh-chaturthi"
    | "navratri"
    | "dussehra"
    | "diwali"
    | "chhath"
    | "winter"
    | "christmas";

export type SeasonalPreference = "auto" | "off" | SeasonalThemeId;

export type SeasonalEffectType = "ribbon" | "embers" | "colors" | "sun" | "rain" | "diya" | "snow" | "confetti" | "frost";

export interface SeasonalThemeConfig {
    id: SeasonalThemeId;
    name: string;
    label: string;
    windowText: string;
    effect: SeasonalEffectType;
    bgTint: string;
    pageBg: string;
    accentColor: string;
    ribbon?: string;
    particleColors: string[];
    swatch: [string, string, string];
    description: string;
}

export const SEASONAL_STORAGE_KEY = "portfolio_seasonal_override";

export const SEASONAL_THEMES: SeasonalThemeConfig[] = [
    {
        id: "new-year",
        name: "New Year",
        label: "Happy New Year",
        windowText: "Dec 30 – Jan 2",
        effect: "confetti",
        bgTint: "radial-gradient(circle at 15% 10%, rgba(99, 102, 241, 0.2), transparent 40%), radial-gradient(circle at 85% 12%, rgba(234, 179, 8, 0.2), transparent 40%)",
        pageBg: "linear-gradient(135deg, #eef2ff 0%, #ffffff 50%, #fefce8 100%)",
        accentColor: "#4f46e5",
        ribbon: "linear-gradient(90deg, #4f46e5, #eab308, #06b6d4)",
        particleColors: ["#eab308", "#6366f1", "#06b6d4", "#f43f5e"],
        swatch: ["#312e81", "#eab308", "#06b6d4"],
        description: "Crisp indigo & champagne-gold celebration confetti.",
    },
    {
        id: "lohri",
        name: "Lohri",
        label: "Happy Lohri",
        windowText: "Jan 12 – Jan 14",
        effect: "embers",
        bgTint: "radial-gradient(circle at 50% 100%, rgba(245, 158, 11, 0.24), transparent 46%), radial-gradient(circle at 10% 10%, rgba(234, 88, 12, 0.14), transparent 38%)",
        pageBg: "linear-gradient(135deg, #fffbeb 0%, #fff7ed 55%, #fef3c7 100%)",
        accentColor: "#ea580c",
        ribbon: "linear-gradient(90deg, #ea580c, #f59e0b, #fbbf24)",
        particleColors: ["#f59e0b", "#ea580c", "#fde047"],
        swatch: ["#ea580c", "#f59e0b", "#fde68a"],
        description: "Warm bonfire amber tint with gently rising golden embers.",
    },
    {
        id: "makar-sankranti",
        name: "Sankranti / Pongal",
        label: "Happy Makar Sankranti & Pongal",
        windowText: "Jan 14 – Jan 16",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 82% 10%, rgba(245, 158, 11, 0.2), transparent 40%), radial-gradient(circle at 18% 18%, rgba(14, 165, 233, 0.16), transparent 40%)",
        pageBg: "linear-gradient(135deg, #f0f9ff 0%, #fffbeb 55%, #fef3c7 100%)",
        accentColor: "#0284c7",
        ribbon: "linear-gradient(90deg, #0ea5e9, #f59e0b, #ef4444)",
        particleColors: ["#0ea5e9", "#f59e0b", "#ef4444", "#10b981"],
        swatch: ["#0ea5e9", "#f59e0b", "#ef4444"],
        description: "Bright kite-sky azure & marigold harvest accent ribbon.",
    },
    {
        id: "republic-day",
        name: "Republic Day",
        label: "Happy Republic Day 🇮🇳",
        windowText: "Jan 25 – Jan 27",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 12% 8%, rgba(255, 153, 51, 0.2), transparent 40%), radial-gradient(circle at 88% 12%, rgba(19, 136, 8, 0.17), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fff7ed 0%, #ffffff 50%, #f0fdf4 100%)",
        accentColor: "#1d4ed8",
        ribbon: "linear-gradient(90deg, #ff9933 0%, #ffffff 50%, #138808 100%)",
        particleColors: ["#ff9933", "#1d4ed8", "#138808"],
        swatch: ["#ff9933", "#ffffff", "#138808"],
        description: "Soft saffron, white & green ribbon with tricolor petals.",
    },
    {
        id: "vasant-panchami",
        name: "Vasant Panchami",
        label: "Happy Vasant Panchami",
        windowText: "Jan / Feb (Lunar)",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 50% 8%, rgba(250, 204, 21, 0.22), transparent 44%), radial-gradient(circle at 15% 85%, rgba(245, 158, 11, 0.14), transparent 38%)",
        pageBg: "linear-gradient(135deg, #fefce8 0%, #fffbeb 55%, #ffffff 100%)",
        accentColor: "#ca8a04",
        ribbon: "linear-gradient(90deg, #facc15, #f59e0b, #fde047)",
        particleColors: ["#eab308", "#facc15", "#fb923c"],
        swatch: ["#eab308", "#fde047", "#ffffff"],
        description: "Serene spring mustard-yellow glow with floating petals.",
    },
    {
        id: "holi",
        name: "Holi",
        label: "Happy Holi",
        windowText: "March (Lunar)",
        effect: "colors",
        bgTint: "radial-gradient(circle at 15% 15%, rgba(236, 72, 153, 0.2), transparent 38%), radial-gradient(circle at 85% 20%, rgba(6, 182, 212, 0.2), transparent 38%), radial-gradient(circle at 50% 90%, rgba(250, 204, 21, 0.18), transparent 42%)",
        pageBg: "linear-gradient(135deg, #fdf2f8 0%, #f0f9ff 52%, #fefce8 100%)",
        accentColor: "#db2777",
        ribbon: "linear-gradient(90deg, #ec4899, #a855f7, #06b6d4, #facc15)",
        particleColors: ["#ec4899", "#06b6d4", "#facc15", "#a855f7"],
        swatch: ["#ec4899", "#06b6d4", "#facc15"],
        description: "Pastel gulal powder-puff clouds blooming softly.",
    },
    {
        id: "eid",
        name: "Eid Mubarak",
        label: "Eid Mubarak",
        windowText: "Lunar (Eid)",
        effect: "frost",
        bgTint: "radial-gradient(circle at 85% 12%, rgba(16, 185, 129, 0.18), transparent 42%), radial-gradient(circle at 15% 88%, rgba(234, 179, 8, 0.14), transparent 40%)",
        pageBg: "linear-gradient(135deg, #ecfdf5 0%, #ffffff 55%, #fefce8 100%)",
        accentColor: "#047857",
        ribbon: "linear-gradient(90deg, #047857, #eab308, #10b981)",
        particleColors: ["#10b981", "#eab308", "#34d399"],
        swatch: ["#047857", "#eab308", "#ecfdf5"],
        description: "Graceful emerald & crescent-gold glow with twinkling stars.",
    },
    {
        id: "baisakhi",
        name: "Baisakhi / Ugadi",
        label: "Happy Baisakhi & Ugadi",
        windowText: "Apr 13 – Apr 15",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 18% 12%, rgba(245, 158, 11, 0.2), transparent 40%), radial-gradient(circle at 82% 85%, rgba(16, 185, 129, 0.16), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fffbeb 0%, #ffffff 50%, #ecfdf5 100%)",
        accentColor: "#d97706",
        ribbon: "linear-gradient(90deg, #f59e0b, #10b981, #fbbf24)",
        particleColors: ["#f59e0b", "#10b981", "#ea580c"],
        swatch: ["#f59e0b", "#10b981", "#fef3c7"],
        description: "Vibrant spring harvest gold & green with drifting petals.",
    },
    {
        id: "summer",
        name: "Summer",
        label: "Summer Edition",
        windowText: "Apr – Jun",
        effect: "sun",
        bgTint: "radial-gradient(circle at 88% 8%, rgba(251, 191, 36, 0.24), transparent 42%), radial-gradient(circle at 12% 18%, rgba(56, 189, 248, 0.16), transparent 38%)",
        pageBg: "linear-gradient(135deg, #fefce8 0%, #ffffff 48%, #e0f2fe 100%)",
        accentColor: "#d97706",
        particleColors: ["#fbbf24", "#38bdf8", "#fde68a"],
        swatch: ["#f59e0b", "#fef3c7", "#38bdf8"],
        description: "Warm sunlit sky glow with diagonal golden god-rays.",
    },
    {
        id: "rainy",
        name: "Rainy / Monsoon",
        label: "Monsoon Edition",
        windowText: "Jul – Sep",
        effect: "rain",
        bgTint: "radial-gradient(circle at 20% 0%, rgba(14, 165, 233, 0.2), transparent 44%), radial-gradient(circle at 80% 10%, rgba(71, 85, 105, 0.18), transparent 44%)",
        pageBg: "linear-gradient(135deg, #e2e8f0 0%, #f1f5f9 50%, #e0f2fe 100%)",
        accentColor: "#0284c7",
        particleColors: ["#0284c7", "#475569", "#38bdf8"],
        swatch: ["#0284c7", "#cbd5e1", "#334155"],
        description: "Cool slate-teal atmosphere with rain streaks & ripples.",
    },
    {
        id: "independence-day",
        name: "Independence Day",
        label: "Happy Independence Day 🇮🇳",
        windowText: "Aug 14 – Aug 16",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 10% 10%, rgba(255, 153, 51, 0.2), transparent 40%), radial-gradient(circle at 90% 10%, rgba(19, 136, 8, 0.17), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fff7ed 0%, #ffffff 50%, #f0fdf4 100%)",
        accentColor: "#1e3a8a",
        ribbon: "linear-gradient(90deg, #ff9933 0%, #ffffff 50%, #138808 100%)",
        particleColors: ["#ff9933", "#1e3a8a", "#138808"],
        swatch: ["#ff9933", "#1e3a8a", "#138808"],
        description: "Clean tricolor top ribbon with drifting petals.",
    },
    {
        id: "raksha-bandhan",
        name: "Raksha Bandhan",
        label: "Happy Raksha Bandhan",
        windowText: "Aug (Lunar)",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 15% 12%, rgba(244, 63, 94, 0.18), transparent 40%), radial-gradient(circle at 85% 18%, rgba(245, 158, 11, 0.18), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fff1f2 0%, #ffffff 50%, #fffbeb 100%)",
        accentColor: "#e11d48",
        ribbon: "linear-gradient(90deg, #e11d48, #f59e0b, #fb7185)",
        particleColors: ["#f43f5e", "#f59e0b", "#fda4af"],
        swatch: ["#e11d48", "#f59e0b", "#ffe4e6"],
        description: "Warm rose & golden silk ribbon with delicate petals.",
    },
    {
        id: "janmashtami",
        name: "Janmashtami",
        label: "Happy Janmashtami",
        windowText: "Aug / Sep (Lunar)",
        effect: "frost",
        bgTint: "radial-gradient(circle at 20% 10%, rgba(14, 165, 233, 0.2), transparent 42%), radial-gradient(circle at 85% 18%, rgba(16, 185, 129, 0.16), transparent 40%)",
        pageBg: "linear-gradient(135deg, #eff6ff 0%, #ecfeff 55%, #ecfdf5 100%)",
        accentColor: "#0369a1",
        ribbon: "linear-gradient(90deg, #1d4ed8, #0ea5e9, #10b981, #eab308)",
        particleColors: ["#0284c7", "#10b981", "#eab308"],
        swatch: ["#1d4ed8", "#10b981", "#eab308"],
        description: "Peacock-blue, emerald & gold glow with shimmering stars.",
    },
    {
        id: "ganesh-chaturthi",
        name: "Ganesh Chaturthi",
        label: "Ganpati Bappa Morya",
        windowText: "Aug / Sep (Lunar)",
        effect: "ribbon",
        bgTint: "radial-gradient(circle at 15% 12%, rgba(234, 88, 12, 0.2), transparent 40%), radial-gradient(circle at 85% 15%, rgba(234, 179, 8, 0.18), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fff7ed 0%, #fefce8 52%, #fef2f2 100%)",
        accentColor: "#c2410c",
        ribbon: "linear-gradient(90deg, #ea580c, #facc15, #dc2626)",
        particleColors: ["#ea580c", "#f59e0b", "#dc2626"],
        swatch: ["#ea580c", "#f59e0b", "#dc2626"],
        description: "Festive vermilion & marigold accents with drifting petals.",
    },
    {
        id: "navratri",
        name: "Navratri / Durga Puja",
        label: "Shubh Navratri",
        windowText: "Sep / Oct (Lunar)",
        effect: "colors",
        bgTint: "radial-gradient(circle at 15% 12%, rgba(225, 29, 72, 0.2), transparent 40%), radial-gradient(circle at 85% 18%, rgba(245, 158, 11, 0.2), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fff1f2 0%, #fffbeb 52%, #fdf4ff 100%)",
        accentColor: "#be123c",
        ribbon: "linear-gradient(90deg, #be123c, #f59e0b, #7c3aed)",
        particleColors: ["#e11d48", "#f59e0b", "#a855f7", "#fb923c"],
        swatch: ["#be123c", "#f59e0b", "#7c3aed"],
        description: "Vibrant crimson, magenta & royal gold celebratory glow.",
    },
    {
        id: "dussehra",
        name: "Dussehra / Onam",
        label: "Happy Dussehra",
        windowText: "Sep / Oct (Lunar)",
        effect: "embers",
        bgTint: "radial-gradient(circle at 50% 100%, rgba(234, 88, 12, 0.2), transparent 46%), radial-gradient(circle at 85% 10%, rgba(245, 158, 11, 0.18), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fff7ed 0%, #fefce8 55%, #ffffff 100%)",
        accentColor: "#c2410c",
        ribbon: "linear-gradient(90deg, #dc2626, #f59e0b, #fde047)",
        particleColors: ["#f59e0b", "#ea580c", "#fde047"],
        swatch: ["#dc2626", "#f59e0b", "#fef9c3"],
        description: "Triumphant saffron-gold glow with gentle rising sparks.",
    },
    {
        id: "diwali",
        name: "Diwali",
        label: "Happy Diwali",
        windowText: "Oct / Nov (Lunar)",
        effect: "diya",
        bgTint: "radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.24), transparent 44%), radial-gradient(circle at 15% 85%, rgba(124, 58, 237, 0.16), transparent 40%)",
        pageBg: "linear-gradient(135deg, #fffbeb 0%, #fdf4ff 52%, #fef3c7 100%)",
        accentColor: "#b45309",
        ribbon: "linear-gradient(90deg, #7c3aed, #f59e0b, #fde047, #f59e0b, #7c3aed)",
        particleColors: ["#f59e0b", "#fde047", "#fb923c"],
        swatch: ["#6d28d9", "#f59e0b", "#fde047"],
        description: "Royal gold & violet fairy lights with micro fireworks.",
    },
    {
        id: "chhath",
        name: "Chhath Puja",
        label: "Happy Chhath Puja",
        windowText: "6 Days After Diwali",
        effect: "embers",
        bgTint: "radial-gradient(circle at 50% 100%, rgba(249, 115, 22, 0.26), transparent 48%), radial-gradient(circle at 50% 0%, rgba(251, 191, 36, 0.18), transparent 40%)",
        pageBg: "linear-gradient(180deg, #fefce8 0%, #fff7ed 60%, #ffedd5 100%)",
        accentColor: "#c2410c",
        ribbon: "linear-gradient(90deg, #ea580c, #fb923c, #fde047)",
        particleColors: ["#fb923c", "#f59e0b", "#fde047"],
        swatch: ["#ea580c", "#fb923c", "#fef08a"],
        description: "Warm sunrise orange-gold horizon glow with rising light.",
    },
    {
        id: "winter",
        name: "Winter",
        label: "Winter Edition",
        windowText: "Nov – Feb (Default)",
        effect: "frost",
        bgTint: "radial-gradient(circle at 15% 10%, rgba(56, 189, 248, 0.18), transparent 40%), radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.14), transparent 40%)",
        pageBg: "linear-gradient(135deg, #f0f9ff 0%, #f8fafc 50%, #eef2ff 100%)",
        accentColor: "#0284c7",
        particleColors: ["#0284c7", "#38bdf8", "#6366f1"],
        swatch: ["#0ea5e9", "#e0f2fe", "#6366f1"],
        description: "Cool icy-blue mist with twinkling frost sparkles.",
    },
    {
        id: "christmas",
        name: "Christmas",
        label: "Merry Christmas",
        windowText: "Dec 22 – Dec 26",
        effect: "snow",
        bgTint: "radial-gradient(circle at 12% 10%, rgba(225, 29, 72, 0.15), transparent 38%), radial-gradient(circle at 88% 10%, rgba(16, 185, 129, 0.16), transparent 38%)",
        pageBg: "linear-gradient(135deg, #fff1f2 0%, #f8fafc 48%, #ecfdf5 100%)",
        accentColor: "#be123c",
        ribbon: "linear-gradient(90deg, #be123c, #ffffff, #047857)",
        particleColors: ["#38bdf8", "#0284c7", "#ffffff"],
        swatch: ["#be123c", "#ffffff", "#047857"],
        description: "Ruby & evergreen fairy lights with parallax snowfall.",
    },
];

// Approximate lunar festival dates [month (1-12), day]
const LUNAR_WINDOWS: Record<
    number,
    { holi: [number, number]; diwali: [number, number]; chhath: [number, number]; navratri: [number, number]; dussehra: [number, number] }
> = {
    2026: { holi: [3, 4], navratri: [10, 11], dussehra: [10, 20], diwali: [11, 8], chhath: [11, 15] },
    2027: { holi: [3, 22], navratri: [9, 30], dussehra: [10, 9], diwali: [10, 29], chhath: [11, 4] },
    2028: { holi: [3, 11], navratri: [9, 19], dussehra: [9, 28], diwali: [10, 17], chhath: [10, 23] },
    2029: { holi: [3, 1], navratri: [10, 8], dussehra: [10, 17], diwali: [11, 5], chhath: [11, 11] },
    2030: { holi: [3, 20], navratri: [9, 28], dussehra: [10, 6], diwali: [10, 26], chhath: [11, 1] },
};

function getISTParts(date: Date = new Date()) {
    const formatter = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "numeric",
        day: "numeric",
    });
    const parts = formatter.formatToParts(date);
    const year = Number(parts.find((p) => p.type === "year")?.value ?? date.getFullYear());
    const month = Number(parts.find((p) => p.type === "month")?.value ?? date.getMonth() + 1);
    const day = Number(parts.find((p) => p.type === "day")?.value ?? date.getDate());
    return { year, month, day };
}

function isWithinDays(month: number, day: number, targetMonth: number, targetDay: number, span: number) {
    const a = new Date(2026, month - 1, day).getTime();
    const b = new Date(2026, targetMonth - 1, targetDay).getTime();
    return Math.abs(a - b) <= span * 86400000;
}

export function detectAutoSeasonalTheme(date: Date = new Date()): SeasonalThemeId {
    const { year, month, day } = getISTParts(date);

    // Fixed-date festivals
    if ((month === 12 && day >= 30) || (month === 1 && day <= 2)) return "new-year";
    if (month === 1 && day >= 12 && day <= 13) return "lohri";
    if (month === 1 && day >= 14 && day <= 16) return "makar-sankranti";
    if (month === 1 && day >= 25 && day <= 27) return "republic-day";
    if (month === 4 && day >= 13 && day <= 15) return "baisakhi";
    if (month === 8 && day >= 14 && day <= 16) return "independence-day";
    if (month === 12 && day >= 22 && day <= 26) return "christmas";

    // Lunar festivals
    const lunar = LUNAR_WINDOWS[year];
    if (lunar) {
        if (isWithinDays(month, day, lunar.holi[0], lunar.holi[1], 1)) return "holi";
        if (isWithinDays(month, day, lunar.navratri[0], lunar.navratri[1], 2)) return "navratri";
        if (isWithinDays(month, day, lunar.dussehra[0], lunar.dussehra[1], 1)) return "dussehra";
        if (isWithinDays(month, day, lunar.diwali[0], lunar.diwali[1], 2)) return "diwali";
        if (isWithinDays(month, day, lunar.chhath[0], lunar.chhath[1], 1)) return "chhath";
    }

    // Seasonal fallback
    if (month >= 4 && month <= 6) return "summer";
    if (month >= 7 && month <= 9) return "rainy";
    return "winter";
}

export function getStoredSeasonalPreference(): SeasonalPreference {
    if (typeof window === "undefined") return "auto";
    const raw = window.localStorage.getItem(SEASONAL_STORAGE_KEY);
    if (!raw || raw === "auto" || raw === "off") return (raw as SeasonalPreference) || "auto";
    return SEASONAL_THEMES.some((t) => t.id === raw) ? (raw as SeasonalThemeId) : "auto";
}

export function setStoredSeasonalPreference(pref: SeasonalPreference) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(SEASONAL_STORAGE_KEY, pref);
    window.dispatchEvent(new CustomEvent("portfolio:seasonal-change", { detail: pref }));
}

export function resolveActiveSeasonalTheme(pref: SeasonalPreference): SeasonalThemeConfig | null {
    if (pref === "off") return null;
    const id = pref === "auto" ? detectAutoSeasonalTheme() : pref;
    return SEASONAL_THEMES.find((t) => t.id === id) ?? null;
}
