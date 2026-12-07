import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "JY FILMS · Jose Yuniz — Filmmaker, Video Editor & AI Web Developer",
  description:
    "Visual Direction, Filmmaking, Video Editing, Motion Graphics, VFX & AI Web Production by Jose Yuniz (JY FILMS). Based in Valencia, Venezuela — available worldwide.",
  openGraph: {
    title: "JY FILMS · Jose Yuniz — Visual Direction & AI Production",
    description:
      "Portfolio of Jose Yuniz (JY FILMS): Filmmaking, Editing, Color Grading, Motion & VFX, AI Video Generation and AI Web Development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${syne.variable} ${cormorant.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#050505] text-white antialiased selection:bg-white selection:text-[#050505] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
