import { useEffect } from "react";

/**
 * Lightweight native smooth-navigation handler.
 * Lenis & duplicate ScrollTrigger card animations were removed so Framer Motion
 * owns reveals cleanly and native browser scrolling runs at a locked 60 FPS.
 */
export function useGsapAnimations() {
    useEffect(() => {
        const smoothNavigate = (event: Event) => {
            const { id } = (event as CustomEvent<{ id: string }>).detail;
            const target = document.getElementById(id);
            if (!target) return;
            const y = target.getBoundingClientRect().top + window.scrollY - 88;
            window.scrollTo({ top: y, behavior: "smooth" });
        };

        window.addEventListener("portfolio:scroll-to", smoothNavigate);
        return () => window.removeEventListener("portfolio:scroll-to", smoothNavigate);
    }, []);
}
