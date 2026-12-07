"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Film, X } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { getYouTubeEmbedUrl } from "@/data/projects";

export interface ActiveVideoPayload {
  title: string;
  client: string;
  year: string;
  role: string;
  summary?: string;
  videoSrc: string;
  youtubeUrl?: string;
  aspect?: "16/9" | "9/16" | "1/1";
  isShowreel?: boolean;
  isFullLocal?: boolean;
}

interface VideoModalProps {
  video: ActiveVideoPayload | null;
  locale: Locale;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  locale,
  onClose,
}) => {
  const t = TRANSLATIONS[locale].modal;

  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [video, onClose]);

  const ytEmbed = video ? getYouTubeEmbedUrl(video.youtubeUrl) : null;
  const isVertical = video?.aspect === "9/16";
  const isSquare = video?.aspect === "1/1";

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#050505]/92 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${
              isVertical ? "max-w-[520px]" : isSquare ? "max-w-[680px]" : "max-w-5xl"
            } bg-[#0d0d0f] border border-white/15 rounded-xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.95)]`}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#08080a]">
              <div className="flex items-center gap-3 min-w-0">
                <Film className="w-4 h-4 text-[#a0a0a0] shrink-0" />
                <div className="truncate">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#66666a]">
                    {video.client} · {video.year}
                  </p>
                  <h3 className="font-display text-base md:text-lg font-bold text-white truncate">
                    {video.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-[#050505] transition-colors font-mono text-[10px] uppercase tracking-[0.16em] cursor-pointer shrink-0"
              >
                <span className="hidden sm:inline">{t.close}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Video Stage */}
            <div className="bg-black flex items-center justify-center">
              {ytEmbed ? (
                <div className="w-full aspect-video">
                  <iframe
                    src={ytEmbed}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <video
                  src={video.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  loop={!video.isShowreel && !video.isFullLocal}
                  className={`w-full block bg-black ${
                    isVertical
                      ? "max-h-[72vh] object-contain"
                      : isSquare
                      ? "max-h-[68vh] object-contain"
                      : "w-full aspect-video max-h-[74vh] object-cover"
                  }`}
                />
              )}
            </div>

            {/* Credits Footer */}
            <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0a0a0c]">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a0a0a0]">
                  {t.role}: <span className="text-white">{video.role}</span>
                </p>
                {video.summary && (
                  <p className="text-xs md:text-sm text-[#a0a0a0] max-w-2xl">
                    {video.summary}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {video.youtubeUrl ? (
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#050505] font-mono text-[10px] uppercase tracking-[0.16em] font-medium hover:bg-neutral-200 transition-colors"
                  >
                    <span>{t.openOnYoutube}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  !video.isShowreel &&
                  !video.isFullLocal && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#66666a] border border-white/10 px-2.5 py-1 rounded">
                      {t.youtubePending}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
