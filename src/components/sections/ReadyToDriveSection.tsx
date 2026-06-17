import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function ReadyToDriveSection() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="ready-heading">
      {/* Background photo */}
      <Image
        src="/images/stock-rizeni.jpg"
        alt="Sebejistá řidička za volantem vozu"
        fill
        className="object-cover object-center -z-10"
        sizes="100vw"
      />
      {/* Overlays for legibility + brand tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052e22]/92 via-[#064e3b]/80 to-[#047857]/40"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-36">
        <FadeIn direction="up" className="max-w-xl">
          <p className="text-sm font-semibold text-[#6ee7b7] uppercase tracking-widest mb-4">
            Začněte ještě dnes
          </p>
          <h2
            id="ready-heading"
            className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5"
          >
            Sedněte si za volant{" "}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              s jistotou
            </span>
          </h2>
          <p className="text-[1.0625rem] text-[#d1fae5] leading-relaxed mb-9 max-w-md">
            Zapíšeme vás do nejbližšího volného termínu. Bez čekání, bez fronty —
            stačí zavolat nebo napsat a první jízdu naplánujeme společně.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/kontakt"
              className="group inline-flex items-center justify-center gap-2 bg-white text-[#065f46] text-[1rem] font-semibold px-7 py-3.5 rounded-lg shadow-lg hover:bg-[#f0fdf4] transition-all hover:gap-3"
            >
              Chci začít jezdit
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`tel:${SITE.phonePlain}`}
              className="inline-flex items-center justify-center gap-2 border border-white/40 bg-white/5 text-white text-[1rem] font-semibold px-7 py-3.5 rounded-lg backdrop-blur-sm hover:bg-white/15 transition-colors"
            >
              <Phone size={16} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
