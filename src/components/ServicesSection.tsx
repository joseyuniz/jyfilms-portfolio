"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface ServicesSectionProps {
  locale: Locale;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const ServicesSection: React.FC<ServicesSectionProps> = ({ locale }) => {
  const t = TRANSLATIONS[locale].services;
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = t.pillars[activeIdx];

  return (
    <section
      id="services"
      className="py-20 md:py-28 border-b border-white/[0.08] bg-[#08080a] relative"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Top Editorial Heading */}
        <div className="mb-12 md:mb-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#66666a]">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white">
            {t.titleWhite}{" "}
            <span className="font-serif italic font-normal lowercase text-[#a0a0a0]">
              {t.titleSerif}
            </span>
          </h2>
        </div>

        {/* STRV-inspired Hanging-Eyebrow Manifesto with Inline Micro-Looper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-14 md:pb-20 border-b border-white/[0.08]"
        >
          <div className="lg:col-span-3 flex items-start gap-4">
            <div className="w-24 aspect-video rounded overflow-hidden border border-white/20 bg-black shrink-0">
              <video
                src="/media/ai_flow_webdev.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#66666a] leading-relaxed">
              {t.hangingLabel}
            </span>
          </div>

          <p className="lg:col-span-9 text-xl sm:text-2xl md:text-3xl font-normal text-white/90 leading-[1.35] tracking-tight">
            {t.statement}
          </p>
        </motion.div>

        {/* Interactive 5-Pillar Capabilities Split */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 5 Disciplines List */}
          <div className="lg:col-span-7 divide-y divide-white/[0.09] border-b border-white/[0.09]">
            {t.pillars.map((pillar, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={pillar.index}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="py-6 cursor-pointer group"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 md:gap-6">
                      <span
                        className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                          isActive ? "text-white" : "text-[#66666a]"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-white/55 group-hover:text-white/85"
                          }`}
                        >
                          {pillar.name}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66666a] mt-1">
                          {pillar.tagline}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-white translate-x-0.5 -translate-y-0.5"
                          : "text-[#66666a]"
                      }`}
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-0 sm:pl-10 md:pl-11 space-y-4">
                          <p className="text-sm md:text-base text-[#a0a0a0] leading-relaxed max-w-2xl">
                            {pillar.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {pillar.deliverables.map((del) => (
                              <span
                                key={del}
                                className="px-3 py-1 rounded-full border border-white/15 bg-[#0d0d0f] font-mono text-[10px] uppercase tracking-[0.14em] text-white/90"
                              >
                                — {del}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Cinema Monitor Previewing Active Capability */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-xl overflow-hidden border border-white/[0.16] bg-[#0d0d0f] shadow-[0_24px_70px_rgba(0,0,0,0.8)]">
              {/* Monitor Chrome */}
              <div className="px-4 py-3 border-b border-white/10 bg-[#070709] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#a0a0a0]">
                <span>[ {activePillar.index} / 05 ]</span>
                <span className="text-white truncate max-w-[65%]">
                  {activePillar.name}
                </span>
              </div>

              <div className="relative aspect-video bg-black overflow-hidden">
                <video
                  key={activePillar.preview}
                  src={activePillar.preview}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                  <span>{activePillar.tagline}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    LIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
