"use client";

import React from "react";
import { motion } from "framer-motion";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface AboutSectionProps {
  locale: Locale;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const TOOLS = [
  "Adobe Premiere Pro",
  "Adobe After Effects",
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Figma",
  "CapCut Pro",
  "Claude AI",
  "Antigravity",
  "Notion",
];

export const AboutSection: React.FC<AboutSectionProps> = ({ locale }) => {
  const t = TRANSLATIONS[locale].about;

  return (
    <section
      id="about"
      className="py-20 md:py-28 border-b border-white/[0.08] bg-[#070709] relative"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#66666a]">
          {t.eyebrow}
        </span>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Patrick David-inspired Personal Signature + Bio Draft */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="relative">
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-[-0.03em] leading-[0.93] text-white">
                <span className="block text-white/60">{t.greeting}</span>
                <span className="block">{t.name}</span>
              </h2>
              <p className="font-serif italic text-2xl sm:text-3xl text-[#a0a0a0] mt-2">
                {t.signature}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-2xl">
                {t.bioParagraph1}
              </p>
              <p className="text-sm md:text-base text-[#a0a0a0] leading-relaxed max-w-2xl">
                {t.bioParagraph2}
              </p>
            </div>

            {/* Quick Facts Row */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-7 border-t border-white/[0.09]">
              {t.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#66666a]">
                    {stat.label}
                  </p>
                  <p className="font-sans text-sm md:text-base font-medium text-white mt-1">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Stack & Pipeline */}
            <div className="mt-8 pt-6 border-t border-white/[0.09]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#66666a] mb-3">
                {t.toolsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full border border-white/12 bg-[#0d0d0f] font-mono text-[10px] uppercase tracking-[0.14em] text-[#a0a0a0]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Filmmaker Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="group relative aspect-[4/5] max-w-md mx-auto rounded-xl overflow-hidden border border-white/[0.16] bg-[#0d0d0f] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
              {/* Jose Yuniz Editorial Portrait */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/jose-portrait.jpg"
                alt="Jose Yuniz — JY FILMS"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle noir vignette & bottom scrim */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-[#050505]/30"
              />

              {/* Camera Viewfinder Corner Brackets */}
              <span className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-white/45" />
              <span className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-white/45" />
              <span className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-white/45" />
              <span className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-white/45" />

              {/* Top Viewfinder Metadata */}
              <div className="pointer-events-none absolute top-5 inset-x-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/75">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  REC · 4K
                </span>
                <span>24FPS · 50MM</span>
              </div>

              {/* Bottom Brand Lockup */}
              <div className="pointer-events-none absolute bottom-5 inset-x-6 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                <div>
                  <p className="font-serif italic normal-case text-lg text-white leading-none">
                    Jose Yuniz
                  </p>
                  <p className="text-[9px] text-[#a0a0a0] mt-1">
                    DIRECTOR · EDITOR · AI DEV
                  </p>
                </div>
                <span className="text-[#a0a0a0]">JY FILMS</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
