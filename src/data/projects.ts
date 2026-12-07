export type ProjectCategory = "filmmaking" | "editing" | "motion" | "ai";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: ProjectCategory;
  roles: {
    es: string;
    en: string;
  };
  summary: {
    es: string;
    en: string;
  };
  /** Preview local optimizado corto (sin audio) para hover en la tarjeta */
  previewVideo?: string;
  /** Video largo con audio para el reproductor modal (cuando no está en YouTube) */
  modalVideo?: string;
  /** Imagen de portada opcional (ej. miniatura de YouTube) cuando no hay preview local */
  posterImage?: string;
  /**
   * Pega aquí el enlace de YouTube (watch?v=... o youtu.be/...)
   * cuando esté publicado. Si está vacío, el modal reproduce el preview local.
   */
  youtubeUrl?: string;
  aspect: "16/9" | "9/16" | "1/1";
  featured?: boolean;
  /** Tamaño en la grilla Bento principal (estilo Stereo Creative 2:1 / 1:1:1 / 1:2) */
  bentoSpan?: "wide" | "narrow" | "third";
}

export const SHOWREEL_MEDIA = {
  title: "JY FILMS — Official Showreel 2026",
  client: "JY FILMS · Jose Yuniz",
  year: "2026",
  previewLoop: "/media/showreel-hero-loop.mp4?v=3",
  fullVideo: "/media/showreel-hero-loop.mp4?v=3",
  /** Link de YouTube del Showreel oficial */
  youtubeUrl: "https://www.youtube.com/watch?v=tcGP2KbtC_8",
};

export const PROJECTS: ProjectItem[] = [
  // --- ROW 1 (2:1 split): Wide Left + Narrow Right ---
  {
    id: "nadie-como-tu",
    index: "01",
    title: "Nadie Como Tú",
    client: "Luis Pinto",
    year: "2026",
    category: "filmmaking",
    roles: {
      es: "Dirección · Drone · Cámara · Color",
      en: "Direction · Drone · Camera · Color",
    },
    summary: {
      es: "Videoclip musical con tomas aéreas dinámicas de seguimiento y planos contrapicados de alto impacto.",
      en: "Music video featuring dynamic aerial drone tracking shots and low-angle cinematic framing.",
    },
    previewVideo: "/media/car_drone.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=3EkwfVNgWYw",
    aspect: "16/9",
    featured: true,
    bentoSpan: "wide",
  },
  {
    id: "medicina-y-meditacion",
    index: "02",
    title: "Medicina y Meditación",
    client: "ChessyMan",
    year: "2026",
    category: "motion",
    roles: {
      es: "Dirección · VFX · Composición IA · Edición",
      en: "Direction · VFX · AI Compositing · Editing",
    },
    summary: {
      es: "Escenas cinematográficas que fusionan rodaje real, rotoscopia y entornos generados con inteligencia artificial.",
      en: "Cinematic music video blending live-action footage, rotoscopy and AI-generated environments.",
    },
    previewVideo: "/media/medicina_beach_ai.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=hO-KDcsKsA8",
    aspect: "16/9",
    featured: true,
    bentoSpan: "narrow",
  },

  // --- ROW 2 (1:1:1 split): Three Equal Cards ---
  {
    id: "juan-da-roots",
    index: "03",
    title: "Roots — Visual Piece",
    client: "Juan Da Roots",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Drone · Tracking 3D · Edición",
      en: "Drone · 3D Tracking · Editing",
    },
    summary: {
      es: "Secuencias aéreas integradas con títulos trackeados en 3D y ritmo musical limpio.",
      en: "Aerial cinematography paired with 3D-tracked titles and clean musical rhythm.",
    },
    previewVideo: "/media/roots_drone.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=Y5SXnrXFW2Y",
    aspect: "16/9",
    featured: true,
    bentoSpan: "third",
  },
  {
    id: "derick-longform",
    index: "04",
    title: "Long-Form & Motion Callouts",
    client: "Derick",
    year: "2026",
    category: "editing",
    roles: {
      es: "Edición YouTube · Motion Graphics · Ritmo",
      en: "YouTube Editing · Motion Graphics · Pacing",
    },
    summary: {
      es: "Edición narrativa de formato largo con gráficos en pantalla, retención visual y mezcla profesional.",
      en: "Long-form narrative YouTube editing featuring custom on-screen graphics and retention pacing.",
    },
    previewVideo: "/media/derick_gfx.mp4",
    modalVideo: "/media/derick_1min.mp4",
    youtubeUrl: "",
    aspect: "16/9",
    featured: true,
    bentoSpan: "third",
  },
  {
    id: "ai-cinema-web",
    index: "05",
    title: "AI Cinema & Web Systems",
    client: "JY FILMS AI Lab",
    year: "2026",
    category: "ai",
    roles: {
      es: "Generación IA · Google Flow · Desarrollo Web IA",
      en: "AI Video Generation · Google Flow · AI Web Dev",
    },
    summary: {
      es: "Producción audiovisual con inteligencia artificial y desarrollo de interfaces web interactivas a medida.",
      en: "Generative AI video production paired with bespoke interactive web development.",
    },
    previewVideo: "/media/ai_flow_cinema.mp4",
    youtubeUrl: "", // Pega aquí el link de YouTube si aplica
    aspect: "16/9",
    featured: true,
    bentoSpan: "third",
  },

  // --- ROW 3 (1:2 mirrored split): Narrow Left + Wide Right ---
  {
    id: "dias-duros",
    index: "06",
    title: "Días Duros",
    client: "ChessyMan",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Fotografía B&W · Textura Film · Edición",
      en: "B&W Cinematography · Film Texture · Editing",
    },
    summary: {
      es: "Estética monocromática de alto contraste, film burns orgánicos y atmósfera cruda.",
      en: "High-contrast monochrome cinematography with organic film burns and raw atmosphere.",
    },
    previewVideo: "/media/diasduros_bw.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=2d8QJ1qIOYE",
    aspect: "16/9",
    featured: true,
    bentoSpan: "narrow",
  },
  {
    id: "academia-pto-cabello",
    index: "07",
    title: "Match Day — Academia Pto. Cabello",
    client: "Academia Puerto Cabello",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Cobertura Deportiva · Drone · Edición",
      en: "Sports Coverage · Drone · Editing",
    },
    summary: {
      es: "Cobertura de fútbol profesional capturando el ritmo del partido, la hinchada y las jugadas decisivas.",
      en: "Pro match-day sports coverage capturing stadium energy, aerial framing and decisive goals.",
    },
    previewVideo: "/media/futbol_goal.mp4",
    modalVideo: "/media/academia_full.mp4",
    youtubeUrl: "",
    aspect: "16/9",
    featured: true,
    bentoSpan: "wide",
  },

  // --- ARCHIVE & FILTERABLE PROJECTS ---
  {
    id: "luisito-leon",
    index: "08",
    title: "Stand-Up 4K & Neon Titles",
    client: "Luisito León",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Grabación 4K · Títulos Animados · Edición",
      en: "4K Filming · Neon Titles · Editing",
    },
    summary: {
      es: "Registro multicámara 4K de show de stand-up con apertura animada y mezcla limpia.",
      en: "4K live stand-up special capture with animated neon title sequence and crisp audio mix.",
    },
    previewVideo: "/media/luisito_standup.mp4",
    youtubeUrl: "",
    aspect: "16/9",
  },
  {
    id: "campus-suenos",
    index: "09",
    title: "Campus de Sueños y Esperanzas",
    client: "Documental / Institucional",
    year: "2025",
    category: "editing",
    roles: {
      es: "Drone · Color Grading · Narrativa",
      en: "Drone · Color Grading · Narrative",
    },
    summary: {
      es: "Pieza audiovisual con narrativa emotiva, tomas aéreas y corrección de color cálida.",
      en: "Emotional documentary-style visual piece featuring aerial shots and warm color grading.",
    },
    previewVideo: "/media/campus_drone.mp4",
    youtubeUrl: "",
    aspect: "16/9",
  },
  {
    id: "elivito-skate",
    index: "10",
    title: "Elivito — Skate Videopart",
    client: "Elivito",
    year: "2025",
    category: "editing",
    roles: {
      es: "Edición · Ritmo · VFX Skate",
      en: "Editing · Rhythm · Skate VFX",
    },
    summary: {
      es: "Cortes rápidos sincronizados, VFX creativos y energía urbana en una videopart de skate.",
      en: "Fast beat-synced cuts, playful VFX and urban energy in a dedicated skate videopart.",
    },
    previewVideo: "/media/skate_vfx.mp4",
    youtubeUrl: "",
    aspect: "16/9",
  },
  {
    id: "lighting-studio-4k",
    index: "11",
    title: "Chromatic Studio Session",
    client: "Music Production",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Dirección de Fotografía · Iluminación · 4K",
      en: "Cinematography · Lighting · 4K",
    },
    summary: {
      es: "Iluminación estilizada magenta y cian con narrativa visual cinematográfica en estudio.",
      en: "Stylized magenta and cyan lighting design crafted for an intimate 4K studio session.",
    },
    previewVideo: "/media/final1_magenta.mp4",
    youtubeUrl: "",
    aspect: "16/9",
  },
  {
    id: "yosef-forest",
    index: "12",
    title: "Yosef — Atmospheric Visuals",
    client: "Yosef",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Cinematografía · Atmósfera · Color",
      en: "Cinematography · Atmosphere · Color",
    },
    summary: {
      es: "Planos en exteriores naturales con tratamiento de color moody y narrativa contemplativa.",
      en: "Natural outdoor cinematography graded with moody atmospheric tones.",
    },
    previewVideo: "/media/yosef_forest.mp4",
    youtubeUrl: "",
    aspect: "16/9",
  },
  {
    id: "faces-event",
    index: "13",
    title: "Pre-Bienvenida FACES",
    client: "FACES",
    year: "2025",
    category: "filmmaking",
    roles: {
      es: "Cobertura de Evento · Drone · Aftermovie",
      en: "Live Event Coverage · Drone · Aftermovie",
    },
    summary: {
      es: "Aftermovie de evento masivo con tomas aéreas sobre la multitud y ritmo enérgico.",
      en: "High-energy crowd event aftermovie with sweeping aerial drone perspectives.",
    },
    previewVideo: "/media/faces_drone.mp4",
    youtubeUrl: "",
    aspect: "16/9",
  },
  {
    id: "strimo-3d-loop",
    index: "14",
    title: "Strimo — 3D Brand Loop",
    client: "Strimo",
    year: "2026",
    category: "motion",
    roles: {
      es: "Animación 3D · Loop de Marca",
      en: "3D Animation · Brand Loop",
    },
    summary: {
      es: "Identidad en movimiento con loop 3D impecable para visuales en vivo y redes sociales.",
      en: "Seamless 3D brand motion loop built for live visuals and social identity.",
    },
    previewVideo: "/media/logo_strimo3d.mp4",
    modalVideo: "/media/reels/logo_strimo3d_full.mp4",
    youtubeUrl: "",
    aspect: "1/1",
  },
  {
    id: "ai-scene-composition",
    index: "15",
    title: "AI Commercial & Scene Lab",
    client: "JY FILMS AI Lab",
    year: "2026",
    category: "ai",
    roles: {
      es: "Composición IA · Dirección Creativa",
      en: "AI Scene Composition · Creative Direction",
    },
    summary: {
      es: "Escenas comerciales estilizadas generadas y compuestas con herramientas de IA de última generación.",
      en: "Stylized commercial scenes generated and composited with next-gen AI pipelines.",
    },
    previewVideo: "/media/ai_elvis.mp4",
    modalVideo: "/media/reels/ai_commercial_full.mp4",
    youtubeUrl: "",
    aspect: "9/16",
  },
  {
    id: "reels-retention-pack",
    index: "16",
    title: "Short-Form Retention Reels",
    client: "Odontopediatría · Marcas & Creadores",
    year: "2026",
    category: "editing",
    roles: {
      es: "Edición 9:16 · Hooks · Subtítulos Dinámicos",
      en: "9:16 Editing · Retention Hooks · Dynamic Captions",
    },
    summary: {
      es: "Reels comerciales y de marca personal optimizados para retención, claridad visual y conversión.",
      en: "Commercial and personal-brand vertical Reels crafted for retention and visual punch.",
    },
    previewVideo: "/media/reel_odonto.mp4",
    modalVideo: "/media/reels/reel_odonto_full.mp4",
    youtubeUrl: "",
    aspect: "9/16",
  },
  {
    id: "carlotafest",
    index: "17",
    title: "CARLOTAFEST — Festival de Patineta",
    client: "Carlota Skate · Evento Anual",
    year: "2024",
    category: "filmmaking",
    roles: {
      es: "Grabación · Edición · Aftermovie",
      en: "Filming · Editing · Event Aftermovie",
    },
    summary: {
      es: "Cobertura audiovisual y edición del festival anual de patineta CARLOTAFEST, capturando la cultura skate y energía del evento.",
      en: "Event coverage and edit for the annual CARLOTAFEST skateboarding festival, capturing skate culture and crowd energy.",
    },
    posterImage: "https://i.ytimg.com/vi/g9iIypBaDho/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=g9iIypBaDho",
    aspect: "16/9",
  },
  {
    id: "video-tanque-carlotaforever",
    index: "18",
    title: "Video Tanque — #CarlotaForever",
    client: "Carlota Skate",
    year: "2024",
    category: "filmmaking",
    roles: {
      es: "Grabación · Dirección · Edición",
      en: "Filming · Direction · Editing",
    },
    summary: {
      es: "Pieza audiovisual de skate grabada y editada por Jose Yuniz rindiendo tributo a la escena local (#CarlotaForever).",
      en: "Skateboarding film shot and edited by Jose Yuniz celebrating the local scene (#CarlotaForever).",
    },
    previewVideo: "/media/tanque_ext.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=627VDpFEwt8",
    aspect: "16/9",
  },
];

export interface FilmstripItem {
  id: string;
  label: string;
  tag: string;
  /** Preview ligero en loop para el carrusel */
  src: string;
  /** Versión completa con audio para reproducir al hacer clic */
  modalSrc?: string;
  aspect: "9/16" | "1/1" | "16/9";
  client: string;
  category: ProjectCategory;
}

export const FILMSTRIP_ITEMS: FilmstripItem[] = [
  {
    id: "fs-roto-ribbon",
    label: "Rotoscopy Layer Mask",
    tag: "VFX · 9:16",
    src: "/media/roto_ribbon.mp4",
    modalSrc: "/media/reels/roto_ribbon_full.mp4",
    aspect: "9/16",
    client: "Motion Study",
    category: "motion",
  },
  {
    id: "fs-strimo",
    label: "Strimo 3D Loop",
    tag: "3D MOTION · 1:1",
    src: "/media/logo_strimo3d.mp4",
    modalSrc: "/media/reels/logo_strimo3d_full.mp4",
    aspect: "1/1",
    client: "Strimo",
    category: "motion",
  },
  {
    id: "fs-ai-elvis",
    label: "AI Commercial Reel",
    tag: "AI LAB · 9:16",
    src: "/media/ai_elvis.mp4",
    modalSrc: "/media/reels/ai_commercial_full.mp4",
    aspect: "9/16",
    client: "JY AI Lab",
    category: "ai",
  },
  {
    id: "fs-ai-webdev",
    label: "AI System Architecture",
    tag: "AI WEB · 16:9",
    src: "/media/ai_flow_webdev.mp4",
    aspect: "16/9",
    client: "JY FILMS",
    category: "ai",
  },
  {
    id: "fs-odonto",
    label: "Dynamic Captions Reel",
    tag: "SHORT-FORM · 9:16",
    src: "/media/reel_odonto.mp4",
    modalSrc: "/media/reels/reel_odonto_full.mp4",
    aspect: "9/16",
    client: "Odontopediatría",
    category: "editing",
  },
  {
    id: "fs-roto-gsl",
    label: "GSL — Los Capitanes",
    tag: "ROTOSCOPY · 9:16",
    src: "/media/roto_gsl.mp4?v=2",
    modalSrc: "/media/reels/roto_gsl_full.mp4?v=2",
    aspect: "9/16",
    client: "GSL Skate",
    category: "motion",
  },
  {
    id: "fs-garafia",
    label: "Garafía Coffee — Brand Reel",
    tag: "COMMERCIAL · 9:16",
    src: "/media/reel_garafia.mp4",
    modalSrc: "/media/reels/reel_garafia_full.mp4",
    aspect: "9/16",
    client: "Garafía Coffee",
    category: "editing",
  },
  {
    id: "fs-paiklas",
    label: "Paiklas — Destino Playa",
    tag: "TRAVEL AD · 9:16",
    src: "/media/reel_paiklas.mp4",
    modalSrc: "/media/reels/reel_paiklas_full.mp4",
    aspect: "9/16",
    client: "Paiklas",
    category: "editing",
  },
  {
    id: "fs-chaquetas",
    label: "Chaquetas Béisbol — Promo",
    tag: "COMMERCIAL · 9:16",
    src: "/media/reel_chaquetas.mp4",
    modalSrc: "/media/reels/reel_chaquetas_full.mp4",
    aspect: "9/16",
    client: "Sportswear",
    category: "editing",
  },
  {
    id: "fs-luisito-cita",
    label: "Sketch — La 1ra Cita",
    tag: "CREATOR REEL · 9:16",
    src: "/media/reel_luisito_cita.mp4",
    modalSrc: "/media/reels/reel_luisito_cita_full.mp4",
    aspect: "9/16",
    client: "Luisito León",
    category: "editing",
  },
  {
    id: "fs-nubia-spa",
    label: "Nubia Spa — Manos y Pies",
    tag: "BEAUTY REEL · 9:16",
    src: "/media/reel_nubia_spa.mp4",
    modalSrc: "/media/reels/reel_nubia_spa_full.mp4",
    aspect: "9/16",
    client: "Nubia Spa",
    category: "editing",
  },
  {
    id: "fs-thc",
    label: "THC Horizon Logo Reveal",
    tag: "BRAND MOTION · 16:9",
    src: "/media/logo_thc.mp4",
    modalSrc: "/media/reels/logo_thc_full.mp4",
    aspect: "16/9",
    client: "THC Horizon",
    category: "motion",
  },
  {
    id: "fs-drogon",
    label: "Retention Hook Reel",
    tag: "SHORT-FORM · 9:16",
    src: "/media/reel_drogon.mp4",
    modalSrc: "/media/reels/reel_drogon_full.mp4",
    aspect: "9/16",
    client: "Drogon",
    category: "editing",
  },
  {
    id: "fs-rana",
    label: "2D Frame Animation",
    tag: "2D MOTION · 9:16",
    src: "/media/anim_rana.mp4",
    modalSrc: "/media/reels/anim_rana_full.mp4",
    aspect: "9/16",
    client: "NVE Motion",
    category: "motion",
  },
  {
    id: "fs-china",
    label: "Commercial Promo Reel",
    tag: "COMMERCIAL · 9:16",
    src: "/media/reel_china.mp4",
    modalSrc: "/media/reels/reel_china_full.mp4",
    aspect: "9/16",
    client: "Boletería",
    category: "editing",
  },
  {
    id: "fs-porto",
    label: "Travel & Sound Mix",
    tag: "REEL · 9:16",
    src: "/media/reel_porto.mp4",
    modalSrc: "/media/reels/reel_porto_full.mp4",
    aspect: "9/16",
    client: "Porto Travel",
    category: "editing",
  },
  {
    id: "fs-shn",
    label: "Location Commercial Reel",
    tag: "REEL · 9:16",
    src: "/media/reel_shn.mp4",
    modalSrc: "/media/reels/reel_shn_full.mp4",
    aspect: "9/16",
    client: "SHN · Valencia",
    category: "editing",
  },
  {
    id: "fs-regueton",
    label: "Kinetic Motion Ad",
    tag: "MOTION AD · 9:16",
    src: "/media/post_regueton.mp4",
    modalSrc: "/media/reels/post_regueton_full.mp4",
    aspect: "9/16",
    client: "Music Promo",
    category: "motion",
  },
];

/**
 * Convierte cualquier link estándar de YouTube en URL de embed limpia.
 */
export function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0&modestbranding=1`;
    }
  }
  return null;
}
