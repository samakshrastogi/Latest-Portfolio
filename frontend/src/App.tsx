import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import SeasonalOverlay from "./components/SeasonalOverlay";
import SamaThemePage from "./pages/SamaThemePage";
import logo from "./assets/logo.png";

import HeroSection from "./sections/HeroSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ExperienceSection from "./sections/ExperienceSection";
import SystemsSection from "./sections/SystemsSection";
import CertificatesSection from "./sections/CertificatesSection";
import ContactSection from "./sections/ContactSection";
import { useGsapAnimations } from "./hooks/useGsapAnimations";
import {
  getStoredSeasonalPreference,
  resolveActiveSeasonalTheme,
  setStoredSeasonalPreference,
  type SeasonalPreference,
} from "./lib/seasonalTheme";

// Main portfolio layout
export default function App() {
  useGsapAnimations();

  const [isSamaRoute, setIsSamaRoute] = useState(
    () => typeof window !== "undefined" && window.location.pathname.replace(/\/+$/, "") === "/sama"
  );
  const [seasonalPref, setSeasonalPref] = useState<SeasonalPreference>(
    () => getStoredSeasonalPreference()
  );

  const activeTheme = resolveActiveSeasonalTheme(seasonalPref);

  useEffect(() => {
    const root = document.documentElement;
    if (!activeTheme) {
      root.style.setProperty("--season-primary", "#4f46e5");
      root.style.setProperty("--season-secondary", "#06b6d4");
      root.style.setProperty("--season-tint", "rgba(79, 70, 229, 0.08)");
      root.style.setProperty("--season-border", "rgba(15, 23, 42, 0.1)");
      root.style.setProperty("--season-btn", "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)");
      root.style.setProperty("--season-heading", "linear-gradient(90deg, #020617 0%, #312e81 55%, #475569 100%)");
      return;
    }

    const primary = activeTheme.accentColor;
    const secondary = activeTheme.swatch[2] !== "#ffffff" && activeTheme.swatch[2] !== "#ecfdf5"
      ? activeTheme.swatch[2]
      : activeTheme.swatch[0];
    root.style.setProperty("--season-primary", primary);
    root.style.setProperty("--season-secondary", secondary);
    root.style.setProperty("--season-tint", `${primary}18`);
    root.style.setProperty("--season-border", `${primary}36`);
    root.style.setProperty("--season-btn", `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`);
    root.style.setProperty("--season-heading", `linear-gradient(90deg, #020617 0%, ${primary} 60%, ${secondary} 100%)`);
  }, [activeTheme]);

  useEffect(() => {
    const onPopState = () => {
      setIsSamaRoute(window.location.pathname.replace(/\/+$/, "") === "/sama");
    };
    const onSeasonalChange = (event: Event) => {
      const next = (event as CustomEvent<SeasonalPreference>).detail;
      setSeasonalPref(next);
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("portfolio:seasonal-change", onSeasonalChange);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("portfolio:seasonal-change", onSeasonalChange);
    };
  }, []);

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!favicon) return;

    const image = new Image();
    image.src = logo;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;

      const context = canvas.getContext("2d");
      if (!context) return;

      context.beginPath();
      context.arc(32, 32, 32, 0, Math.PI * 2);
      context.closePath();
      context.clip();
      context.drawImage(image, 0, 0, 64, 64);

      favicon.href = canvas.toDataURL("image/png");
      favicon.type = "image/png";
    };
  }, []);

  const handleSelectSeasonal = (pref: SeasonalPreference) => {
    setSeasonalPref(pref);
    setStoredSeasonalPreference(pref);
  };

  const navigateHome = () => {
    window.history.pushState({}, "", "/");
    setIsSamaRoute(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative overflow-x-hidden text-slate-950">
      {/* Lightweight static background coordinated with active seasonal theme */}
      <div
        className="fixed inset-0 -z-50 transition-colors duration-500"
        style={{
          background: activeTheme
            ? activeTheme.pageBg
            : "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #eef2ff 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-30"
        style={{
          background:
            "radial-gradient(circle at 8% 12%, rgba(34, 211, 238, 0.14), transparent 38%), radial-gradient(circle at 92% 86%, rgba(99, 102, 241, 0.14), transparent 40%)",
        }}
      />
      <div className="fixed inset-0 -z-20 opacity-[0.28] bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Seasonal & Festival ambient layer */}
      <SeasonalOverlay theme={activeTheme} />

      {isSamaRoute ? (
        <SamaThemePage
          preference={seasonalPref}
          activeTheme={activeTheme}
          onSelect={handleSelectSeasonal}
          onBack={navigateHome}
        />
      ) : (
        <>
          <Navbar />
          <ScrollProgress />
          <CursorGlow />

          <main className="relative z-10">
            <HeroSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <SystemsSection />
            <CertificatesSection />
            <ContactSection />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}
