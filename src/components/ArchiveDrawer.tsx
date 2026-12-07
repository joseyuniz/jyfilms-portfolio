"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/projects";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface ArchiveDrawerProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ArchiveDrawer: React.FC<ArchiveDrawerProps> = ({
  open,
  locale,
  onClose,
  onSelectProject,
}) => {
  const t = TRANSLATIONS[locale].archive;
  const [hovered, setHovered] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex justify-end"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-full bg-[#070709] border-l border-white/15 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 md:px-8 py-6 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
                  {t.title}
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a0a0a0] mt-1">
                  {t.subtitle} ({PROJECTS.length})
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
                aria-label="Close archive"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Hover Preview Strip (Desktop) */}
            <div className="hidden sm:block px-6 md:px-8 py-4 border-b border-white/10 bg-[#0b0b0e]">
              <div className="flex items-center gap-4">
                <div className="w-40 aspect-video rounded-md overflow-hidden border border-white/15 bg-black shrink-0">
                  {(hovered ?? PROJECTS[0]).previewVideo ? (
                    <video
                      key={(hovered ?? PROJECTS[0]).previewVideo}
                      src={(hovered ?? PROJECTS[0]).previewVideo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={(hovered ?? PROJECTS[0]).posterImage}
                      alt={(hovered ?? PROJECTS[0]).title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66666a]">
                    {(hovered ?? PROJECTS[0]).index} · {(hovered ?? PROJECTS[0]).client}
                  </p>
                  <p className="font-display text-lg font-bold text-white truncate">
                    {(hovered ?? PROJECTS[0]).title}
                  </p>
                  <p className="text-xs text-[#a0a0a0] line-clamp-2 mt-1">
                    {(hovered ?? PROJECTS[0]).summary[locale]}
                  </p>
                </div>
              </div>
            </div>

            {/* Hairline Table */}
            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-4">
              <div className="grid grid-cols-12 pb-3 border-b border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-[#66666a]">
                <span className="col-span-6">{t.colProject}</span>
                <span className="col-span-4">{t.colRole}</span>
                <span className="col-span-2 text-right">{t.colYear}</span>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {PROJECTS.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setHovered(project)}
                    onClick={() => {
                      onClose();
                      onSelectProject(project);
                    }}
                    className="w-full py-4 grid grid-cols-12 items-center gap-2 text-left group hover:bg-white/[0.03] px-2 -mx-2 rounded transition-colors cursor-pointer"
                  >
                    <div className="col-span-6 flex items-center gap-3 min-w-0">
                      <span className="font-mono text-[10px] text-[#66666a] group-hover:text-white">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm md:text-base font-semibold text-white group-hover:translate-x-1 transition-transform truncate">
                          {project.title}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#66666a] truncate">
                          {project.client}
                        </p>
                      </div>
                    </div>

                    <div className="col-span-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#a0a0a0] truncate">
                      {project.roles[locale]}
                    </div>

                    <div className="col-span-2 flex items-center justify-end gap-2 font-mono text-[11px] text-[#a0a0a0]">
                      <span>{project.year}</span>
                      <Play className="w-3 h-3 text-white opacity-0 group-hover:opacity-100 transition-opacity fill-current" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
