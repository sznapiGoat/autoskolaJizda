"use client";

import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { Star, Phone, ArrowRight, Pause, Play } from "lucide-react";
import { SITE } from "@/lib/data";
import { formatRating } from "@/lib/utils";
import { RevealLines } from "@/components/ui/motion/TextReveal";

const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/search/Autoškola+Jízda+Rakovník";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  // Reduced motion: keep the still poster, never autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    }
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  }

  return (
    <section
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#0b1f17]"
      aria-labelledby="hero-heading"
    >
      {/* Background video (Pexels, free licence) */}
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/video/hero-lesni-cesta-poster.jpg"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/hero-lesni-cesta-sm.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/video/hero-lesni-cesta.mp4" type="video/mp4" />
      </video>

      {/* Legibility scrims: top for the header, bottom/left for the copy */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-[#06140e]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06140e]/90 via-[#06140e]/45 to-[#06140e]/20 lg:bg-gradient-to-r lg:from-[#06140e]/85 lg:via-[#06140e]/50 lg:to-transparent"
      />

      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24">
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
          >
            <span className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-gold text-gold" />
              ))}
            </span>
            {formatRating(SITE.googleRating)} z {SITE.reviewCount} recenzí na Google
          </a>

          <h1
            id="hero-heading"
            className="mb-6 text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]"
          >
            <RevealLines delay={0.12} stagger={0.1}>
              {["Řidičský průkaz", "v klidu a bez stresu."]}
            </RevealLines>
          </h1>

          <p className="mb-9 max-w-xl text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">
            Rakovnická autoškola s&nbsp;trpělivým instruktorem. Učíme česky i&nbsp;arabsky,
            vietnamsky, rusky, anglicky a&nbsp;čínsky.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="/kontakt"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-base font-semibold text-[#065f46] transition-colors hover:bg-[#ecfdf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06140e] active:scale-[0.98]"
            >
              Chci začít jezdit
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${SITE.phonePlain}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-black/20 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06140e] active:scale-[0.98]"
            >
              <Phone size={16} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </m.div>
      </div>

      <button
        type="button"
        onClick={togglePlayback}
        className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 sm:right-6"
        aria-label={playing ? "Pozastavit video na pozadí" : "Přehrát video na pozadí"}
      >
        {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
      </button>
    </section>
  );
}
