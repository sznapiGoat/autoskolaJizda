import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import PageHero, { buttonPrimary } from "@/components/sections/PageHero";
import NativeLanguages from "@/components/sections/NativeLanguages";
import ReadyToDriveSection from "@/components/sections/ReadyToDriveSection";
import { cz, formatRating } from "@/lib/utils";

export const metadata: Metadata = {
  title: "O nás",
  description:
    "Autoškola Jízda Rakovník: kdo jsme a jak učíme. Individuální přístup, moderní klimatizovaná vozidla, výuka i v cizích jazycích. 101 hodnocení 5,0 na Google.",
};

const VALUES = [
  {
    title: "Klidný a lidský přístup",
    body: "Každý se učí jinak. Výcvik přizpůsobujeme tempu žáka, bez zbytečného tlaku a stresu.",
  },
  {
    title: "Pečlivá příprava na zkoušku",
    body: "Naši žáci dosahují u zkoušek velmi dobrých výsledků. Na teorii i jízdu vás připravíme do detailu.",
  },
  {
    title: "Instruktoři s praxí",
    body: "Naši instruktoři mají dlouholetou praxi v oboru. Výuka i výcvik probíhají dle zákona č. 247/2000 Sb.",
  },
];

const GALLERY = [
  {
    src: "/images/real-fabia-leto.jpg",
    alt: "Výcvikové vozidlo Autoškoly Jízda, modrá Škoda Fabia s označením L",
    w: 960,
    h: 538,
    className: "sm:col-span-2",
  },
  {
    src: "/images/real-absolventi-auto.jpg",
    alt: "Dva absolventi Autoškoly Jízda s palcem nahoru u výcvikového vozu",
    w: 640,
    h: 480,
    className: "",
  },
  {
    src: "/images/real-absolvent-les.jpg",
    alt: "Absolvent Autoškoly Jízda ukazuje na výcvikové auto",
    w: 960,
    h: 720,
    className: "",
  },
];

export default function ONasPage() {
  return (
    <main id="main-content">
      <PageHero
        id="o-nas-heading"
        title="Rodinná autoškola z Rakovníka"
        lead={
          <>
            {cz(
              "Nejsme franšíza. Každého žáka bereme jako jednotlivce a výcvik přizpůsobujeme jeho tempu. Na Google nám absolventi zanechali"
            )}{" "}
            {SITE.reviewCount} hodnocení s&nbsp;průměrem {formatRating(SITE.googleRating)}.
          </>
        }
        actions={
          <>
            <Link href="/kontakt" className={buttonPrimary}>
              Chci začít jezdit
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-1 py-3.5 text-[0.9375rem] font-medium text-[#374151] hover:text-[#047857]"
            >
              <MapPin size={16} aria-hidden="true" className="shrink-0 text-[#047857]" />
              {SITE.address}, {SITE.city}
            </a>
          </>
        }
        aside={
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#e5e7eb]">
            <Image
              src="/images/jizda1.jpg"
              alt="Výcvikové vozidlo Autoškoly Jízda, Škoda Fabia s označením L"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        }
      />

      {/* Values */}
      <section className="bg-[#f9fafb] py-20 sm:py-28" aria-labelledby="values-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="mb-12 max-w-2xl">
            <h2 id="values-heading" className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Jak učíme
            </h2>
          </FadeIn>
          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {VALUES.map(({ title, body }) => (
              <StaggerItem key={title}>
                <div className="border-t-2 border-[#047857] pt-5">
                  <h3 className="mb-3 text-xl font-bold text-[#111827]">{cz(title)}</h3>
                  <p className="text-base leading-relaxed text-[#4b5563]">{cz(body)}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Languages */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="langs-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <FadeIn direction="up" className="lg:col-span-5">
            <h2 id="langs-heading" className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Učíme i&nbsp;v&nbsp;cizích jazycích
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-[#4b5563]">
              {cz(
                "Specializujeme se na řidiče-cizince. Tlumočníka zajistíme na celý kurz, od teorie přes jízdy až po zkoušku na magistrátu. Stačí nám to říct předem."
              )}
            </p>
            <Link
              href="/exclusive"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#047857] hover:text-[#065f46]"
            >
              Výuka v cizím jazyce
              <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
          <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
            <NativeLanguages tone="light" size="lg" />
          </FadeIn>
        </div>
      </section>

      {/* Real photos only */}
      <section className="bg-[#f0fdf4] py-20 sm:py-28" aria-labelledby="galerie-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="mb-12 max-w-2xl">
            <h2 id="galerie-heading" className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Naše auto a&nbsp;naši absolventi
            </h2>
          </FadeIn>
          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {GALLERY.map((photo) => (
              <StaggerItem key={photo.src} className={photo.className}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#d1fae5] sm:aspect-auto sm:h-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.w}
                    height={photo.h}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 640px) 100vw, 560px"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <ReadyToDriveSection />
    </main>
  );
}
