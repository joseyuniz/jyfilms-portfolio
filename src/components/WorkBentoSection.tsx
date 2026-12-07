"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Play } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/projects";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface WorkBentoSectionProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
  onOpenArchive: () => void;
}

type FilterKey = "all" | ProjectCategory;

const EASE = [0.22, 1, 0.36, 1] as const;

const BentoCard: React.FC<{
  project: ProjectItem;
  locale: Locale;
  spanClass: string;
  heightClass: string;
  onSelect: () => void;
}> = ({ project, locale, spanClass, heightClass, onSelect }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const t = TRANSLATIONS[locale].work;

  const handleEnter = () => {
    setIsHovered(true);
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setIsHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: EASE }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`${spanClass} ${heightClass} group relative rounded-xl overflow-hidden border border-white/[0.12] hover:border-white/35 bg-[#0d0d0f] cursor-pointer transition-colors duration-300`}
    >
      {/* Video Preview Frame or Poster Image fallback */}
      {project.previewVideo ? (
        <video
          ref={videoRef}
          src={`${project.previewVideo}#t=0.25`}
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={project.posterImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}

      {/* Editorial dark scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/30 to-[#050505]/20 transition-opacity duration-500 group-hover:from-[#050505]/85" />

      {/* Top Row: Index + Live Status */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded bg-[#050505]/75 backdrop-blur-sm border border-white/15 font-mono text-[10px] tracking-[0.18em] text-white/90">
          {project.index} · {project.year}
        </span>

        <span
          className={`px-2.5 py-1 rounded-full border font-mono text-[9px] uppercase tracking-[0.16em] backdrop-blur-sm transition-all duration-300 ${
            isHovered
              ? "bg-white text-[#050505] border-white"
              : "bg-[#050505]/65 text-[#a0a0a0] border-white/15"
          }`}
        >
          {project.youtubeUrl || project.modalVideo ? t.youtubeReady : t.previewTag}
        </span>
      </div>

      {/* Bottom-left Stereo Creative Overlay Stack */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col items-start">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a0a0a0]">
          {project.client}
        </span>
        <h3 className="font-display text-xl sm:text-2xl md:text-[26px] font-bold tracking-tight text-white mt-1 leading-tight">
          {project.title}
        </h3>
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#a0a0a0] mt-1.5">
          {project.roles[locale]}
        </p>

        {/* Frosted Pill CTA */}
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 group-hover:bg-white text-white group-hover:text-[#050505] backdrop-blur-md border border-white/20 transition-all duration-300 font-mono text-[10px] uppercase tracking-[0.16em]">
          <Play className="w-3 h-3 fill-current" />
          <span>{t.watchProject}</span>
        </div>
      </div>
    </motion.article>
  );
};

export const WorkBentoSection: React.FC<WorkBentoSectionProps> = ({
  locale,
  onSelectProject,
  onOpenArchive,
}) => {
  const t = TRANSLATIONS[locale].work;
  const [filter, setFilter] = useState<FilterKey>("all");

  const filterButtons: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.filters.all },
    { key: "filmmaking", label: t.filters.filmmaking },
    { key: "editing", label: t.filters.editing },
    { key: "motion", label: t.filters.motion },
    { key: "ai", label: t.filters.ai },
  ];

  const featuredList = PROJECTS.filter((p) => p.featured);
  const visibleProjects =
    filter === "all"
      ? featuredList
      : PROJECTS.filter((p) => p.category === filter);

  const getSpanClass = (project: ProjectItem) => {
    if (filter !== "all") return "col-span-12 md:col-span-6 lg:col-span-4";
    if (project.bentoSpan === "wide") return "col-span-12 lg:col-span-8";
    if (project.bentoSpan === "narrow") return "col-span-12 lg:col-span-4";
    return "col-span-12 md:col-span-6 lg:col-span-4";
  };

  const getHeightClass = (project: ProjectItem) => {
    if (filter !== "all") return "h-[320px] md:h-[360px]";
    if (project.bentoSpan === "wide" || project.bentoSpan === "narrow") {
      return "h-[340px] sm:h-[400px] lg:h-[450px]";
    }
    return "h-[320px] sm:h-[360px] lg:h-[390px]";
  };

  return (
    <section
      id="work"
      className="py-20 md:py-28 border-b border-white/[0.08] relative"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#66666a]">
              {t.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight leading-[0.98] text-white">
              {t.title}{" "}
              <span className="font-serif italic font-normal lowercase text-[#a0a0a0]">
                {t.titleItalic}
              </span>
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#a0a0a0] max-w-xl">
              {t.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterButtons.map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFilter(btn.key)}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                    active
                      ? "bg-white text-[#050505] border-white font-medium"
                      : "bg-[#0d0d0f] text-[#a0a0a0] border-white/15 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Stereo Creative Bento Grid (2:1 / 1:1:1 / 1:2) */}
        <div className="grid grid-cols-12 gap-3.5 md:gap-4">
          {visibleProjects.map((project) => (
            <BentoCard
              key={project.id}
              project={project}
              locale={locale}
              spanClass={getSpanClass(project)}
              heightClass={getHeightClass(project)}
              onSelect={() => onSelectProject(project)}
            />
          ))}
        </div>

        {/* Patrick David-inspired Dual CTA Bar below cases */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="font-serif italic text-xl md:text-2xl text-[#a0a0a0]">
            {t.archiveNote}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenArchive}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#050505] hover:bg-neutral-200 transition-all font-mono text-[11px] uppercase tracking-[0.16em] font-medium -rotate-1 hover:rotate-0 cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>
                {t.openArchive} ({PROJECTS.length})
              </span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white hover:bg-white/10 transition-all font-mono text-[11px] uppercase tracking-[0.16em]"
            >
              <span>{t.startProject}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
