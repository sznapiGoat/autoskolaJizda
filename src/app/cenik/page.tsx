import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SITE,
  PRICING_TIERS,
  MUNICIPALITY_FEES,
  CANCELLATION_POLICY,
  CONDITIONAL_FEES,
  KONDICE_FEES,
} from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import PageHero, { buttonPrimary } from "@/components/sections/PageHero";
import ReadyToDriveSection from "@/components/sections/ReadyToDriveSection";
import { cz } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ceník",
  description:
    "Ceník kurzů Autoškoly Jízda Rakovník. Kurz skupiny B od 17 000 Kč, výuka v cizím jazyce od 40 000 Kč, kondiční jízdy od 800 Kč. Správní poplatky a podmínky zrušení jízdy.",
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency: "CZK",
    maximumFractionDigits: 0,
  }).format(price);
}

type Row = { name: string; note?: string; price: string; href?: string };

const GROUPS: { id: string; title: string; rows: Row[] }[] = [
  {
    id: "skupina-b",
    title: "Kurz skupiny B",
    rows: PRICING_TIERS.filter((t) => t.id === "basic" || t.id === "standard").map((t) => ({
      name: t.name,
      note: t.description,
      price: formatPrice(t.price),
    })),
  },
  {
    id: "cizi-jazyk",
    title: "Výuka v cizím jazyce",
    rows: PRICING_TIERS.filter((t) => t.id === "exclusive" || t.id === "vip").map((t) => ({
      name: t.name,
      note: t.description,
      price: formatPrice(t.price),
      href: "/exclusive",
    })),
  },
  {
    id: "kondicni",
    title: "Kondiční jízdy",
    rows: KONDICE_FEES.map((k) => ({ name: k.duration, price: k.price })),
  },
  {
    id: "dalsi",
    title: "Další služby",
    rows: [
      ...CONDITIONAL_FEES.map((f) => ({ name: f.item, note: f.note, price: f.price })),
      {
        name: "Výcvik mentora: teoretická příprava",
        note: "Podle počtu hodin, které si zvolíte.",
        price: "dle dohody",
      },
      { name: "Výcvik mentora: výcviková jízda se žákem", price: "2 000 Kč" },
    ],
  },
];

function PriceGroup({ id, title, rows }: { id: string; title: string; rows: Row[] }) {
  return (
    <FadeIn direction="up" className="scroll-mt-28">
      <section id={id} aria-labelledby={`${id}-heading`}>
        <h2 id={`${id}-heading`} className="mb-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
          {title}
        </h2>
        <dl className="divide-y divide-[#e5e7eb]">
          {rows.map((row) => (
            <div key={row.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <dt>
                <span className="text-lg font-semibold text-[#111827]">
                  {row.href ? (
                    <Link href={row.href} className="hover:text-[#047857]">
                      {row.name}
                    </Link>
                  ) : (
                    row.name
                  )}
                </span>
                {row.note && (
                  <span className="mt-1 block max-w-md text-[0.9375rem] leading-relaxed text-[#4b5563]">
                    {cz(row.note)}
                  </span>
                )}
              </dt>
              <dd className="shrink-0 whitespace-nowrap text-2xl font-extrabold tracking-tight text-[#111827]">
                {row.price}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </FadeIn>
  );
}

export default function CenikPage() {
  return (
    <main id="main-content">
      <PageHero
        id="cenik-heading"
        title="Ceník"
        lead={cz(
          "Všechny ceny jsou včetně DPH. Učební materiály v hodnotě cca 500 Kč jsou součástí každého kurzu."
        )}
        className="pb-10 sm:pb-12"
      />

      <section className="bg-white pb-20 sm:pb-28" aria-label="Ceny kurzů a služeb">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="flex flex-col gap-14 lg:col-span-8">
            {GROUPS.map((g) => (
              <PriceGroup key={g.id} {...g} />
            ))}
          </div>

          <aside className="lg:col-span-4" aria-labelledby="platba-heading">
            <FadeIn direction="up" className="lg:sticky lg:top-28">
              <div className="rounded-2xl bg-[#f0fdf4] p-7">
                <h2 id="platba-heading" className="mb-4 text-xl font-bold text-[#111827]">
                  Jak se platí
                </h2>
                <ul className="flex flex-col gap-3 text-[0.9375rem] leading-relaxed text-[#374151]">
                  <li>{cz("Záloha 3 000 Kč při podpisu smlouvy.")}</li>
                  <li>{cz("Zbytek před zahájením výcviku, nebo ve splátkách po dohodě.")}</li>
                  <li>
                    Hotově nebo převodem na účet{" "}
                    <span className="whitespace-nowrap font-semibold text-[#111827]">{SITE.bankAccount}</span>{" "}
                    ({SITE.bankName}).
                  </li>
                </ul>
                <Link href="/kontakt" className={`${buttonPrimary} mt-7 w-full`}>
                  Chci začít jezdit
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>

      {/* Fees paid outside the school + cancellation rules */}
      <section className="bg-[#f9fafb] py-20 sm:py-24" aria-label="Poplatky a podmínky">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <FadeIn direction="up">
            <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Správní poplatky
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#4b5563]">
              {cz("Platí se přímo na magistrátu, nejsou součástí ceny kurzu. Sazby se mohou změnit podle platných předpisů.")}
            </p>
            <dl className="mt-6 divide-y divide-[#e5e7eb]">
              {MUNICIPALITY_FEES.map((fee) => (
                <div key={fee.item} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-[0.9375rem] text-[#374151]">{fee.item}</dt>
                  <dd className="whitespace-nowrap font-semibold text-[#111827]">{fee.amount}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Zrušení jízdy
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#4b5563]">
              {cz("Jízdu zrušíte bez poplatku, když dáte vědět alespoň 24 hodin předem.")}
            </p>
            <dl className="mt-6 divide-y divide-[#e5e7eb]">
              {CANCELLATION_POLICY.map((rule) => (
                <div key={rule.condition} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-[0.9375rem] text-[#374151]">{rule.condition}</dt>
                  <dd
                    className={`whitespace-nowrap text-right font-semibold ${
                      rule.color === "green" ? "text-[#047857]" : "text-[#111827]"
                    }`}
                  >
                    {rule.consequence}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </section>

      <ReadyToDriveSection />
    </main>
  );
}
