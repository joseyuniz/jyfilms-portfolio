"use client";

import React from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { FILMSTRIP_ITEMS, FilmstripItem } from "@/data/projects";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface FilmstripMarqueeProps {
  locale: Locale;
  onSelectItem: (item: FilmstripItem) => void;
}

export const FilmstripMarquee: React.FC<FilmstripMarqueeProps> = ({
  locale,
  onSelectItem,
}) => {
  const t = TRANSLATIONS[locale].filmstrip;

  const getCardSize = (aspect: FilmstripItem["aspect"]) => {
    if (aspect === "9/16") return "w-[190px] sm:w-[220px] aspect-[9/16]";
    if (aspect === "1/1") return "w-[230px] sm:w-[270px] aspect-square";
    return "w-[310px] sm:w-[380px] aspect-video";
  };

  return (
    <section
      id="lab"
      className="py-20 md:py-28 border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#66666a]">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white">
            {t.title}{" "}
            <span className="font-serif italic font-normal lowercase text-[#a0a0a0]">
              {t.titleItalic}
            </span>
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#a0a0a0] max-w-xl">
            {t.subtitle}
          </p>
        </div>

        <a
          href="https://instagram.com/joseyuniz"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full border border-white/20 bg-[#0d0d0f] hover:bg-white hover:text-[#050505] transition-colors font-mono text-[11px] uppercase tracking-[0.16em]"
        >
          <span>{t.handleLabel} · @JOSEYUNIZ</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Stereo Creative-inspired Top-Aligned Mixed-Aspect Contact Sheet Marquee */}
      <div className="relative w-full overflow-hidden py-2">
        {/* Edge Fade Masks */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-24 z-10 bg-gradient-to-r from-[#050505] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-24 z-10 bg-gradient-to-l from-[#050505] to-transparent"
        />

        <div className="animate-marquee flex items-start gap-4 md:gap-5 px-4">
          {[...FILMSTRIP_ITEMS, ...FILMSTRIP_ITEMS].map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => onSelectItem(item)}
              className="group flex flex-col items-start text-left shrink-0 cursor-pointer focus:outline-none"
            >
              <div
                className={`${getCardSize(
                  item.aspect
                )} relative rounded-xl overflow-hidden border border-white/[0.14] group-hover:border-white/45 bg-[#0d0d0f] transition-all duration-300`}
              >
                <video
                  src={`${item.src}#t=0.4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#050505]/75 backdrop-blur-sm border border-white/15 font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white text-[#050505] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </div>

              <div className="mt-2.5 flex flex-col gap-0.5 w-full px-0.5">
                <span className="font-sans text-xs font-medium text-white/90 group-hover:text-white truncate">
                  {item.label}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#66666a] truncate">
                  {item.client}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
