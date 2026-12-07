"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkBentoSection } from "@/components/WorkBentoSection";
import { ToolsMarqueeSection } from "@/components/ToolsMarqueeSection";
import { ServicesSection } from "@/components/ServicesSection";
import { FilmstripMarquee } from "@/components/FilmstripMarquee";
import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";
import { ActiveVideoPayload, VideoModal } from "@/components/VideoModal";
import { ArchiveDrawer } from "@/components/ArchiveDrawer";
import {
  FilmstripItem,
  ProjectItem,
  SHOWREEL_MEDIA,
} from "@/data/projects";
import { Locale } from "@/data/translations";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("es");
  const [activeVideo, setActiveVideo] = useState<ActiveVideoPayload | null>(
    null
  );
  const [archiveOpen, setArchiveOpen] = useState(false);

  // Supports ?lang=en or ?lang=es in URL (also handy when capturing the showreel!) + localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "en" || paramLang === "es") {
      setLocale(paramLang);
      document.documentElement.lang = paramLang;
      return;
    }
    const saved = window.localStorage.getItem("jy-locale");
    if (saved === "en" || saved === "es") {
      setLocale(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const handleToggleLocale = (next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("jy-locale", next);
    } catch {
      // ignore storage restrictions
    }
  };

  const handleOpenShowreel = () => {
    setActiveVideo({
      title: SHOWREEL_MEDIA.title,
      client: SHOWREEL_MEDIA.client,
      year: SHOWREEL_MEDIA.year,
      role:
        locale === "es"
          ? "Dirección · Edición · Color · Motion & VFX · IA & Web"
          : "Direction · Editing · Color · Motion & VFX · AI & Web",
      videoSrc: SHOWREEL_MEDIA.fullVideo,
      youtubeUrl: SHOWREEL_MEDIA.youtubeUrl,
      aspect: "16/9",
      isShowreel: true,
    });
  };

  const handleSelectProject = (project: ProjectItem) => {
    setActiveVideo({
      title: project.title,
      client: project.client,
      year: project.year,
      role: project.roles[locale],
      summary: project.summary[locale],
      videoSrc: project.modalVideo ?? project.previewVideo ?? "",
      youtubeUrl: project.youtubeUrl,
      aspect: project.aspect,
      isFullLocal: Boolean(project.modalVideo),
    });
  };

  const handleSelectFilmstrip = (item: FilmstripItem) => {
    setActiveVideo({
      title: item.label,
      client: item.client,
      year: "2026",
      role: item.tag,
      videoSrc: item.modalSrc ?? item.src,
      aspect: item.aspect,
      isFullLocal: Boolean(item.modalSrc),
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white relative">
      {/* Subtle Noir Film Grain & Vignette (matches Showreel visual identity) */}
      <div className="film-grain" aria-hidden />
      <div className="vignette-overlay" aria-hidden />

      <Navbar locale={locale} onToggleLocale={handleToggleLocale} />

      <main>
        <HeroSection locale={locale} onOpenShowreel={handleOpenShowreel} />

        <WorkBentoSection
          locale={locale}
          onSelectProject={handleSelectProject}
          onOpenArchive={() => setArchiveOpen(true)}
        />

        <ToolsMarqueeSection locale={locale} />

        <ServicesSection locale={locale} />

        <FilmstripMarquee
          locale={locale}
          onSelectItem={handleSelectFilmstrip}
        />

        <AboutSection locale={locale} />
      </main>

      <ContactFooter locale={locale} />

      <VideoModal
        video={activeVideo}
        locale={locale}
        onClose={() => setActiveVideo(null)}
      />

      <ArchiveDrawer
        open={archiveOpen}
        locale={locale}
        onClose={() => setArchiveOpen(false)}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}
