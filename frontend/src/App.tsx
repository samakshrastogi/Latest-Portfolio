import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import logo from "./assets/logo.png";

import HeroSection from "./sections/HeroSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ExperienceSection from "./sections/ExperienceSection";
import SystemsSection from "./sections/SystemsSection";
import CertificatesSection from "./sections/CertificatesSection";
import ContactSection from "./sections/ContactSection";
import { useGsapAnimations } from "./hooks/useGsapAnimations";

export default function App() {
  useGsapAnimations();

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

  return (
    <div className="relative overflow-x-hidden text-slate-950">
      <div className="fixed inset-0 -z-50 bg-linear-to-br from-slate-50 via-white to-indigo-50/80" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-30"
        style={{
          background:
            "radial-gradient(circle at 8% 12%, rgba(34, 211, 238, 0.14), transparent 38%), radial-gradient(circle at 92% 86%, rgba(99, 102, 241, 0.14), transparent 40%)",
        }}
      />
      <div className="fixed inset-0 -z-20 opacity-[0.28] bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:60px_60px]" />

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
    </div>
  );
}
