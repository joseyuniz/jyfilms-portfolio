"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { SHOWREEL_MEDIA } from "@/data/projects";

interface HeroSectionProps {
  locale: Locale;
  onOpenShowreel: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  onOpenShowreel,
}) => {
  const t = TRANSLATIONS[locale].hero;
  const marqueeItems = TRANSLATIONS[locale].marqueeBand;
  const [dateBadge, setDateBadge] = useState("2026");

  useEffect(() => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = now
      .toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
        month: "short",
      })
      .replace(".", "")
      .toUpperCase();
    setDateBadge(`${day} ${month}`);
  }, [locale]);

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Full-Bleed Cinematic Showreel Loop Banner (100vh) */}
      <div className="relative min-h-[92svh] md:min-h-[100svh] w-full flex flex-col justify-between bg-[#050505]">
        {/* Background Showreel Loop Video */}
        <video
          src={SHOWREEL_MEDIA.previewLoop}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Refined Multi-Layer Editorial Scrims: vivid center video, crisp legibility top & bottom */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/82 via-[#050505]/12 to-[#050505]/92"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.04)_0%,rgba(5,5,5,0.52)_100%)]"
        />

        {/* TOP OVERLAY BAR: Stylized Metadata + Availability Pill (below fixed Navbar, never colliding) */}
        <div className="relative z-10 w-full pt-22 md:pt-26">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-t border-b border-white/[0.12] backdrop-blur-[2px]"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/90">
                  {t.kicker}
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#a0a0a0]">
                  {t.location}
                </span>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 self-start sm:self-auto px-4 py-2 rounded-full border border-white/20 bg-[#050505]/65 backdrop-blur-md hover:border-white/50 hover:bg-[#050505]/85 transition-all group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-white animate-starburst shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                </svg>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full border border-white/30 text-white">
                    {dateBadge}
                  </span>
                  <span className="text-white/80 group-hover:text-white transition-colors">
                    {t.available}
                  </span>
                </div>
              </a>
            </motion.div>
          </div>
        </div>

        {/* CENTER BREATHING SPACE: Lets the Showreel Banner Shine + Minimal Play Affordance */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-5 py-8">
          <motion.button
            type="button"
            onClick={onOpenShowreel}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            aria-label={t.ctaReel}
            className="group relative flex items-center justify-center cursor-pointer focus:outline-none"
          >
            <span className="absolute w-24 h-24 md:w-28 md:h-28 rounded-full border border-white/30 group-hover:scale-125 group-hover:opacity-0 transition-all duration-700" />
            <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/40 text-white group-hover:bg-white group-hover:text-[#050505] group-hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-[0_14px_50px_rgba(0,0,0,0.65)]">
              <Play className="w-6 h-6 md:w-7 md:h-7 fill-current ml-1" />
            </span>
          </motion.button>
        </div>

        {/* BOTTOM OVERLAY CONTENT: Clean, Unbroken Editorial Typography + Action Controls */}
        <div className="relative z-10 w-full pb-10 md:pb-14">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
              {/* Left: Clean Monumental Headline (no video cutting through text) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
                className="lg:col-span-8"
              >
                <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded bg-[#050505]/70 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>{t.showreelBarRight}</span>
                </div>

                <h1 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2.2rem,5.6vw,5.4rem)] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.75)]">
                  <span className="block">
                    {t.line1Left} {t.line1Right}
                  </span>
                  <span className="flex flex-wrap items-baseline gap-x-3 md:gap-x-5 mt-1">
                    <span className="font-serif italic font-normal text-[1.08em] text-white/75">
                      {t.line2Prefix}
                    </span>
                    <span>{t.line2Main}</span>
                  </span>
                </h1>

                <p className="mt-4 md:mt-5 text-sm sm:text-base md:text-lg text-white/75 leading-relaxed max-w-2xl">
                  {t.subcopy}
                </p>
              </motion.div>

              {/* Right: Clean Primary CTAs + Scroll Cue */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
                className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4"
              >
                <div className="flex flex-wrap items-center lg:justify-end gap-3">
                  <button
                    type="button"
                    onClick={onOpenShowreel}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#050505] hover:bg-neutral-200 transition-all font-mono text-xs uppercase tracking-[0.16em] font-medium cursor-pointer shadow-lg"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{t.ctaReel}</span>
                  </button>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 bg-[#050505]/55 backdrop-blur-md text-white hover:bg-white/15 transition-all font-mono text-xs uppercase tracking-[0.16em]"
                  >
                    <span>{t.ctaWork}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <a
                  href="#work"
                  className="hidden md:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/70 hover:text-white transition-colors mt-1"
                >
                  <span>{t.scrollHint}</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Monochrome Discipline Marquee below Hero Banner */}
      <div className="bg-[#050505] py-5 border-t border-white/[0.08] overflow-hidden select-none">
        <div className="animate-marquee-slow flex items-center gap-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10">
              <span className="font-mono text-xs md:text-sm uppercase tracking-[0.24em] text-[#66666a]">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
