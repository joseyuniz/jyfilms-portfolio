"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface ContactFooterProps {
  locale: Locale;
}

const EMAIL = "joseyuniz@gmail.com";
const WHATSAPP_NUMBER = "584244119765";
const WHATSAPP_DISPLAY = "+58 424-4119765";

export const ContactFooter: React.FC<ContactFooterProps> = ({ locale }) => {
  const t = TRANSLATIONS[locale].contact;
  const nav = TRANSLATIONS[locale].nav;
  const [copied, setCopied] = useState(false);
  const [valenciaTime, setValenciaTime] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Caracas",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setValenciaTime(formatted);
      } catch {
        setValenciaTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="contact" className="relative bg-[#050505] overflow-hidden">
      {/* Full-Bleed Atmospheric CTA Section (Stereo Creative + STRV + Patrick David) */}
      <div className="relative py-24 md:py-36 border-b border-white/[0.08]">
        {/* Atmospheric dark looping video behind contact CTA */}
        <video
          src="/media/yosef_forest.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/75 to-[#050505] pointer-events-none"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#a0a0a0]">
            {t.eyebrow}
          </span>

          {/* Oversized STRV-style Display CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5"
          >
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[clamp(2.8rem,8.5vw,7.4rem)] text-white">
              <span className="block">{t.headline1}</span>
              <span className="block text-white/85">{t.headline2}</span>
            </h2>

            <div className="mt-6 md:mt-8 flex flex-wrap items-center gap-4 md:gap-6">
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                  "Nuevo proyecto — JY FILMS"
                )}`}
                className="group inline-flex items-baseline gap-3 border-b-2 border-white pb-1.5 text-white hover:text-[#a0a0a0] hover:border-[#a0a0a0] transition-colors"
              >
                <span className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight">
                  → {t.ctaMain}
                </span>
                <span className="font-serif italic text-lg sm:text-2xl text-[#a0a0a0]">
                  {t.ctaReady}
                </span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  t.whatsappPrefill
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050505] hover:bg-neutral-200 transition-colors font-mono text-[11px] uppercase tracking-[0.16em] font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.whatsappCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 bg-[#0d0d0f]/80 hover:bg-white hover:text-[#050505] transition-colors font-mono text-[11px] uppercase tracking-[0.16em] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>
                      {t.copyEmail}: {EMAIL}
                    </span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Patrick David-inspired Interactive Service Topic Pills */}
          <div className="mt-14 md:mt-16 pt-8 border-t border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66666a] mb-4">
              {t.topicsLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.topics.map((topic) => (
                <a
                  key={topic.label}
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                    topic.subject
                  )}`}
                  className="px-4 py-2.5 rounded-full border border-white/20 bg-[#050505]/75 hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-300 font-mono text-[11px] uppercase tracking-[0.16em] text-white"
                >
                  {topic.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Pure #050505 Studio Footer (Stereo Creative + Live Valencia Clock) */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Left: JY FILMS Brand */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo-jy.png"
                alt="JY FILMS"
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-serif italic text-xl text-white">
                  Jose Yuniz
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66666a]">
                  JY FILMS STUDIO
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-2 rounded border border-white/15 bg-[#0d0d0f] font-mono text-[10px] uppercase tracking-[0.18em] text-[#a0a0a0]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>{t.builtWithAi}</span>
            </div>
          </div>

          {/* Right: 3-Column Studio Grid */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Sitemap */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66666a] mb-4">
                {t.sitemap}
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#work" className="hover:text-white transition-colors">
                    {nav.work}
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    {nav.services}
                  </a>
                </li>
                <li>
                  <a href="#lab" className="hover:text-white transition-colors">
                    {nav.lab}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    {nav.about}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66666a] mb-4">
                {t.social}
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="https://instagram.com/joseyuniz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Instagram (@joseyuniz)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@joseyuniz2119"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>YouTube (José Yuniz)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      t.whatsappPrefill
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>WhatsApp ({WHATSAPP_DISPLAY})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>

            {/* Live Studio Clock (Stereo Creative touch) */}
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66666a] mb-4">
                {t.studioTime}
              </p>
              <p className="font-mono text-base text-white tracking-[0.12em]">
                {valenciaTime}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66666a] mt-1">
                UTC-4 · VET
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#66666a]">
          <span>
            © 2026 JY FILMS · JOSE YUNIZ. {t.rights}
          </span>

          <a
            href="#top"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
