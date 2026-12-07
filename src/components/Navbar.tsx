"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ locale, onToggleLocale }) => {
  const t = TRANSLATIONS[locale].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { href: "#work", label: t.work },
    { href: "#services", label: t.services },
    { href: "#lab", label: t.lab },
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.10]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Scroll progress hairline (Patrick David touch) */}
        <motion.div
          style={{ scaleX }}
          className="origin-left h-[1.5px] w-full bg-white/80 absolute bottom-0 left-0 pointer-events-none"
        />

        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Left: Logo JY FILMS + Jose Yuniz */}
          <a
            href="#top"
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label="JY FILMS — Jose Yuniz Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-jy.png"
              alt="JY FILMS Logo"
              className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:flex flex-col leading-none border-l border-white/15 pl-3.5">
              <span className="font-serif italic text-base text-white tracking-wide">
                Jose Yuniz
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#a0a0a0] mt-1">
                {t.roleSubtitle}
              </span>
            </div>
          </a>

          {/* Center: Inline links (visible when at top on desktop, fades slightly when compact) */}
          <nav
            aria-label="Main navigation"
            className={`hidden lg:flex items-center gap-7 transition-opacity duration-300 ${
              scrolled ? "opacity-90" : "opacity-100"
            }`}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a0a0a0] hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-white hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Language Toggle + CTA + Menu Trigger */}
          <div className="flex items-center gap-2.5 md:gap-3.5">
            {/* Bilingual Switch ES / EN */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center border border-white/15 rounded-full p-0.5 bg-[#0d0d0f]/80"
            >
              {(["es", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onToggleLocale(lang)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    locale === lang
                      ? "bg-white text-[#050505] font-medium"
                      : "text-[#a0a0a0] hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Let's Talk Pill */}
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#050505] hover:bg-neutral-200 transition-colors font-mono text-[10px] uppercase tracking-[0.16em] font-medium"
            >
              <span>{t.letsTalk}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* STRV-style minimalist 2-line Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.menu}
              className="h-9 w-9 md:h-10 md:w-10 rounded-full border border-white/20 bg-[#0d0d0f]/80 hover:bg-white hover:text-[#050505] transition-all flex flex-col items-center justify-center gap-1.5 group cursor-pointer"
            >
              <span className="w-4 h-[1.5px] bg-current transition-transform group-hover:translate-x-0.5" />
              <span className="w-4 h-[1.5px] bg-current transition-transform group-hover:-translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen STRV-inspired Editorial Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] bg-[#070709] flex flex-col justify-between p-6 md:p-12"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/logo-jy.png"
                  alt="JY FILMS"
                  className="h-8 w-auto"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66666a]">
                  JOSE YUNIZ · MENU
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 font-mono text-[11px] uppercase tracking-[0.16em] text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
              >
                <span>{t.close}</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Giant Staggered Display Links */}
            <div className="flex flex-col items-center justify-center gap-4 md:gap-6 my-auto">
              {navLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.05 + idx * 0.05,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline gap-4 font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-white/85 hover:text-white transition-colors"
                >
                  <span className="font-mono text-xs md:text-sm text-[#66666a] group-hover:text-white transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="group-hover:italic group-hover:font-serif group-hover:font-normal transition-all">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Bottom Micro-Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#a0a0a0]">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <a
                  href="mailto:joseyuniz@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  joseyuniz@gmail.com
                </a>
                <a
                  href="https://wa.me/584244119765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WA +58 424-4119765 ↗
                </a>
              </div>
              <span>VALENCIA, VENEZUELA · REMOTE WORLDWIDE</span>
              <a
                href="https://instagram.com/joseyuniz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                IG @JOSEYUNIZ ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
