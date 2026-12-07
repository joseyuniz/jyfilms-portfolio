"use client";

import React from "react";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface ToolsMarqueeSectionProps {
  locale: Locale;
}

interface ToolDef {
  id: string;
  name: string;
  category: { es: string; en: string };
  renderLogo: () => React.ReactNode;
}

const AdobeMonogram: React.FC<{ letters: string }> = ({ letters }) => (
  <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
    <rect
      x="3"
      y="3"
      width="42"
      height="42"
      rx="9"
      stroke="currentColor"
      strokeWidth="2.2"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <text
      x="24"
      y="30.5"
      textAnchor="middle"
      fill="currentColor"
      fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
      fontWeight="700"
      fontSize="19"
      letterSpacing="-0.5"
    >
      {letters}
    </text>
  </svg>
);

const TOOLS_LIST: ToolDef[] = [
  {
    id: "premiere",
    name: "Adobe Premiere Pro",
    category: { es: "Edición de Video", en: "Video Editing" },
    renderLogo: () => <AdobeMonogram letters="Pr" />,
  },
  {
    id: "after-effects",
    name: "Adobe After Effects",
    category: { es: "Motion & VFX", en: "Motion & VFX" },
    renderLogo: () => <AdobeMonogram letters="Ae" />,
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    category: { es: "Diseño Vectorial", en: "Vector Design" },
    renderLogo: () => <AdobeMonogram letters="Ai" />,
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    category: { es: "Retoque & Arte", en: "Imaging & Art" },
    renderLogo: () => <AdobeMonogram letters="Ps" />,
  },
  {
    id: "figma",
    name: "Figma",
    category: { es: "Diseño UI / UX", en: "UI / UX Design" },
    renderLogo: () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/tools/figma.png"
        alt="Figma"
        className="w-9 h-9 object-contain brightness-0 invert"
      />
    ),
  },
  {
    id: "capcut",
    name: "CapCut Pro",
    category: { es: "Short-Form & Reels", en: "Short-Form & Reels" },
    renderLogo: () => (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        {/* Official symmetric CapCut ribbon-X geometry */}
        <path
          d="M32 19.5V16.8C32 14.4 30.1 12.5 27.7 12.5H13.8C11.4 12.5 9.5 14.4 9.5 16.8V18.2L38.5 32.5"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 28.5V31.2C32 33.6 30.1 35.5 27.7 35.5H13.8C11.4 35.5 9.5 33.6 9.5 31.2V29.8L38.5 15.5"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "claude",
    name: "Claude AI",
    category: { es: "IA & Código", en: "AI & Engineering" },
    renderLogo: () => (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        {/* Iconic 12-spoke Claude starburst */}
        <g stroke="currentColor" strokeLinecap="round">
          <line x1="24" y1="6" x2="24" y2="19" strokeWidth="2.8" />
          <line x1="24" y1="29" x2="24" y2="42" strokeWidth="2.8" />
          <line x1="6" y1="24" x2="19" y2="24" strokeWidth="2.6" />
          <line x1="29" y1="24" x2="42" y2="24" strokeWidth="2.6" />
          <line x1="15" y1="8.5" x2="21.5" y2="19.8" strokeWidth="2.4" />
          <line x1="26.5" y1="28.2" x2="33" y2="39.5" strokeWidth="2.4" />
          <line x1="33" y1="8.5" x2="26.5" y2="19.8" strokeWidth="2.4" />
          <line x1="21.5" y1="28.2" x2="15" y2="39.5" strokeWidth="2.4" />
          <line x1="8.5" y1="15" x2="19.8" y2="21.5" strokeWidth="2.2" />
          <line x1="28.2" y1="26.5" x2="39.5" y2="33" strokeWidth="2.2" />
          <line x1="39.5" y1="15" x2="28.2" y2="21.5" strokeWidth="2.2" />
          <line x1="19.8" y1="26.5" x2="8.5" y2="33" strokeWidth="2.2" />
        </g>
        <circle cx="24" cy="24" r="3.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "antigravity",
    name: "Antigravity",
    category: { es: "Desarrollo Web IA", en: "AI Web IDE" },
    renderLogo: () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/tools/antigravity.png"
        alt="Antigravity"
        className="w-10 h-10 object-contain brightness-0 invert"
      />
    ),
  },
  {
    id: "notion",
    name: "Notion",
    category: { es: "Producción & Guion", en: "Production & Docs" },
    renderLogo: () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/tools/notion.webp"
        alt="Notion"
        className="w-9 h-9 object-contain brightness-0 invert"
      />
    ),
  },
];

export const ToolsMarqueeSection: React.FC<ToolsMarqueeSectionProps> = ({
  locale,
}) => {
  const t = TRANSLATIONS[locale].tools;

  return (
    <section
      id="tools"
      className="py-16 md:py-22 border-b border-white/[0.08] bg-[#050505] overflow-hidden relative"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#66666a]">
            {t.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white">
            {t.title}{" "}
            <span className="font-serif italic font-normal lowercase text-[#a0a0a0]">
              {t.titleItalic}
            </span>
          </h2>
        </div>

        <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[#66666a] max-w-sm md:text-right">
          {t.hint}
        </p>
      </div>

      {/* Continuous Infinite Marquee of 3D-Spinning Tool Badges */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Edge Fade Masks */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-28 z-10 bg-gradient-to-r from-[#050505] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-28 z-10 bg-gradient-to-l from-[#050505] to-transparent"
        />

        <div className="animate-marquee-tools flex items-center gap-4 md:gap-5 px-4">
          {[...TOOLS_LIST, ...TOOLS_LIST].map((tool, idx) => (
            <div
              key={`${tool.id}-${idx}`}
              className="group tool-card-perspective shrink-0 w-[205px] sm:w-[225px] rounded-xl border border-white/[0.12] hover:border-white/45 bg-[#0d0d0f] hover:bg-[#141417] px-5 py-6 flex flex-col items-center text-center transition-colors duration-300 select-none"
            >
              {/* Spinning 3D Logo Container — rotates 360° on its own Y axis on hover */}
              <div className="tool-logo-spin w-16 h-16 rounded-full border border-white/15 group-hover:border-white/50 bg-[#070709] text-white/85 group-hover:text-white flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.75)]">
                {tool.renderLogo()}
              </div>

              <span className="mt-4 font-display text-sm font-bold tracking-tight text-white">
                {tool.name}
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#66666a] group-hover:text-[#a0a0a0] transition-colors">
                {tool.category[locale]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
