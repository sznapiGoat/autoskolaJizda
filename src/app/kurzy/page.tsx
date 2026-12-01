import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import PageHero, { buttonPrimary, buttonSecondary } from "@/components/sections/PageHero";
import ReadyToDriveSection from "@/components/sections/ReadyToDriveSection";
import { cz } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Kurzy",
  description:
    "Kurzy řidičských průkazů v Autoškole Jízda Rakovník. Skupina B, výuka v cizích jazycích, kondiční jízdy, vrácení ŘP, výcvik mentora L17 a školení řidičů referentů.",
};

const INCLUDED = [
  "Zákonný rozsah výuky a výcviku skupiny B",
  "Teorie na učebně formou přednášek",
  "Praktické jízdy s instruktorem ráno, odpoledne i večer",
  "Zdravotnická příprava",
  "Učební materiály v ceně (cca 500 Kč)",
  "Moderní klimatizované vozidlo",
  "Příprava na zkoušku z teorie i jízdy",
];

const STEPS = [
  { title: "Zápis", desc: "Podpíšeme smlouvu, zaplatíte zálohu 3 000 Kč a dostanete učební materiály." },
  { title: "Teorie", desc: "Přednášky na učebně: předpisy, dopravní značky, pravidla provozu. Rozvrh dostanete při zápisu." },
  { title: "Jízdy", desc: "Výcvik s instruktorem podle vašich možností, ráno, odpoledne i večer." },
  { title: "Zkouška", desc: "Test a jízdní zkouška na magistrátu. Instruktor vás na ni připraví." },
];

// Prices as published on autoskolajizda.cz
const SERVICES = [
  {
    title: "Výuka v cizím jazyce",
    desc: "Arabština, vietnamština, ruština, angličtina, čínština. Tlumočník v ceně.",
    price: "od 40 000 Kč",
    href: "/exclusive",
  },
  {
    title: "Kondiční jízdy",
    desc: "Pro řidiče s průkazem, kteří chtějí získat jistotu po delší pauze.",
    price: "od 800 Kč",
    href: "/cenik",
  },
  {
    title: "Vrácení řidičského průkazu",
    desc: "Přezkoušení pro žadatele o vrácení ŘP po jeho odebrání.",
    price: "6 000 Kč",
    href: "/cenik",
  },
  {
    title: "Výcvik mentora (L17)",
    desc: "Teoretická příprava doprovázející osoby a společná výcviková jízda se žákem.",
    price: "jízda 2 000 Kč",
    href: "/cenik",
  },
  {
    title: "Školení řidičů referentů",
    desc: "Pravidelné školení pro zaměstnance, kteří řídí služební vozidla.",
    price: "dle dohody",
    href: "/kontakt",
  },
  {
    title: "Dárkový poukaz",
    desc: "Kurz nebo kondiční jízdy jako dárek. Poukaz připravíme na míru.",
    price: "dle dohody",
    href: "/kontakt",
  },
];

export default function KurzyPage() {
  return (
    <main id="main-content">
      <PageHero
        id="kurzy-heading"
        title="Kurzy řidičských průkazů"
        lead={cz(
          "Hlavní kurz skupiny B a k němu služby pro cizince, řidiče po pauze, mentory i firmy. Výcvik probíhá v Rakovníku a okolí."
        )}
        actions={
          <>
            <Link href="/kontakt" className={buttonPrimary}>
              Chci začít jezdit
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/cenik" className={buttonSecondary}>
              Ceník
            </Link>
          </>
        }
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e5e7eb]">
            <Image
              src="/images/stock-zacatek.jpg"
              alt="Usměvavá žákyně autoškoly za volantem během výcvikové jízdy"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        }
      />

      {/* Group B course */}
      <section className="bg-[#f9fafb] py-20 sm:py-28" aria-labelledby="b-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="b-heading" className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                Kurz skupiny B
              </h2>
              <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-[#4b5563]">
                {cz("Od zápisu po řidičák v ruce. Vše v zákonném rozsahu dle zákona č. 247/2000 Sb.")}
              </p>
            </div>
            <p className="text-lg text-[#4b5563]">
              od <span className="text-3xl font-extrabold text-[#111827]">17&nbsp;000&nbsp;Kč</span>
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeIn direction="up" className="lg:col-span-5">
              <h3 className="mb-5 text-xl font-bold text-[#111827]">Co je v ceně</h3>
              <ul className="flex flex-col gap-3.5">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#374151]">
                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#047857]" />
                    {cz(item)}
                  </li>
                ))}
              </ul>
              <Link
                href="/cenik"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#047857] hover:text-[#065f46]"
              >
                Basic, Standard a další varianty v ceníku
                <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </FadeIn>

            <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
              <h3 className="mb-5 text-xl font-bold text-[#111827]">Jak kurz probíhá</h3>
              <ol className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2" aria-label="Kroky kurzu">
                {STEPS.map(({ title, desc }, i) => (
                  <li key={title} className="border-t-2 border-[#047857] pt-4">
                    <p className="text-sm font-semibold text-[#047857]">{i + 1}.</p>
                    <p className="mt-1 text-lg font-bold text-[#111827]">{title}</p>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#4b5563]">{cz(desc)}</p>
                  </li>
                ))}
              </ol>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Other services as a price list */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="sluzby-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="mb-10">
            <h2 id="sluzby-heading" className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Další kurzy a služby
            </h2>
          </FadeIn>

          <StaggerContainer staggerDelay={0.05} className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
            {SERVICES.map(({ title, desc, price, href }) => (
              <StaggerItem key={title}>
                <Link
                  href={href}
                  className="group grid grid-cols-1 gap-2 py-6 transition-colors hover:bg-[#f9fafb] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4"
                >
                  <span className="text-lg font-bold text-[#111827] transition-colors group-hover:text-[#047857] sm:col-span-4">
                    {title}
                  </span>
                  <span className="text-[0.9375rem] leading-relaxed text-[#4b5563] sm:col-span-6">
                    {cz(desc)}
                  </span>
                  <span className="flex items-center gap-2 font-semibold text-[#111827] sm:col-span-2 sm:justify-end">
                    {price}
                    <ArrowRight size={15} aria-hidden="true" className="text-[#047857] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <ReadyToDriveSection />
    </main>
  );
}
