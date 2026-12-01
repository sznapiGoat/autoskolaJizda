import type { Metadata } from "next";
import { ExternalLink, Download, ArrowUpRight, Plus } from "lucide-react";
import { RESOURCES_EXTERNAL, RESOURCES_DOWNLOADS, FAQ_ITEMS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import PageHero from "@/components/sections/PageHero";
import ReadyToDriveSection from "@/components/sections/ReadyToDriveSection";
import { cz } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pro studenty: materiály a FAQ",
  description:
    "Studijní materiály, formuláře ke stažení, testové otázky a zákon č. 247/2000 Sb. pro žáky Autoškoly Jízda v Rakovníku.",
};

const TESTS = RESOURCES_EXTERNAL.find((r) => r.id === "etesty");
const OTHER_LINKS = RESOURCES_EXTERNAL.filter((r) => r.id !== "etesty");

const LAW_POINTS = [
  "Teorie: minimálně 25 hodin výuky",
  "Praktický výcvik: minimálně 30 jízdních hodin",
  "Výuka zdravotnické přípravy: 2 hodiny",
  "Výuka předpisů o provozu vozidel: obsažena v teoretické části",
];

export default function StudentiPage() {
  return (
    <main id="main-content">
      <PageHero
        id="studenti-heading"
        title="Pro studenty"
        lead={cz("Testové otázky, formuláře ke stažení, předpisy a odpovědi na nejčastější dotazy.")}
        className="pb-12 sm:pb-14"
      />

      {/* Tests first: the thing students open every day */}
      <section className="bg-white pb-20 sm:pb-28" aria-label="Materiály">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {TESTS && (
            <FadeIn direction="up" className="lg:col-span-5">
              <a
                href={TESTS.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-10 rounded-2xl bg-[#064e3b] p-7 text-white transition-colors hover:bg-[#065f46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 sm:p-8"
                aria-label={`${TESTS.label} (otevře se v novém okně)`}
              >
                <ArrowUpRight size={28} aria-hidden="true" className="self-end text-[#a7f3d0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <div>
                  <h2 className="text-3xl font-bold leading-tight text-white">Procvičujte testy</h2>
                  <p className="mt-3 text-base leading-relaxed text-[#d1fae5]">
                    {cz("Oficiální testové otázky Ministerstva dopravy, ze kterých se skládá zkouška.")}
                  </p>
                  <p className="mt-6 text-sm font-semibold text-white">etesty2.mdcr.cz</p>
                </div>
              </a>
            </FadeIn>
          )}

          <div className="flex flex-col gap-10 rounded-2xl border border-[#e5e7eb] p-7 sm:p-8 lg:col-span-7">
            <FadeIn direction="up" delay={0.05}>
              <h2 className="text-xl font-bold text-[#111827]">Formuláře ke stažení</h2>
              <ul className="mt-3 divide-y divide-[#e5e7eb]">
                {RESOURCES_DOWNLOADS.map((res) => (
                  <li key={res.id}>
                    <a
                      href={res.href}
                      download={res.filename}
                      className="group flex items-start justify-between gap-4 py-4"
                      aria-label={`${res.label} (PDF ke stažení)`}
                    >
                      <span>
                        <span className="block font-semibold text-[#111827] group-hover:text-[#047857]">{res.label}</span>
                        <span className="mt-0.5 block text-sm text-[#6b7280]">{res.description}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#047857]">
                        <Download size={15} aria-hidden="true" />
                        PDF
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <h2 className="text-xl font-bold text-[#111827]">Užitečné odkazy</h2>
              <ul className="mt-3 divide-y divide-[#e5e7eb]">
                {OTHER_LINKS.map((res) => (
                  <li key={res.id}>
                    <a
                      href={res.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 py-4"
                      aria-label={`${res.label} (otevře se v novém okně)`}
                    >
                      <span>
                        <span className="block font-semibold text-[#111827] group-hover:text-[#047857]">{res.label}</span>
                        <span className="mt-0.5 block text-sm text-[#6b7280]">{res.description}</span>
                      </span>
                      <ExternalLink size={15} aria-hidden="true" className="mt-1 shrink-0 text-[#047857]" />
                    </a>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ as native disclosure: accessible, no JS */}
      <section className="bg-[#f9fafb] py-20 sm:py-28" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <FadeIn direction="up" className="lg:col-span-4">
            <h2 id="faq-heading" className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Časté otázky
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.05} className="lg:col-span-8">
            <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
              {FAQ_ITEMS.map((item) => (
                <details key={item.id} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-[#111827] marker:hidden hover:text-[#047857] [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-[#047857] transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className="max-w-2xl pb-5 text-base leading-relaxed text-[#4b5563]">{cz(item.answer)}</p>
                </details>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Legal basis */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="law-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="max-w-3xl">
            <h2 id="law-heading" className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Zákon č.&nbsp;247/2000 Sb.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
              {cz(
                "Výuka a výcvik se řídí zákonem o získávání a zdokonalování odborné způsobilosti k řízení motorových vozidel. Minimální rozsah pro skupinu B:"
              )}
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {LAW_POINTS.map((item) => (
                <li key={item} className="border-l-2 border-[#047857] pl-4 text-[0.9375rem] text-[#374151]">
                  {cz(item)}
                </li>
              ))}
            </ul>
            <a
              href="https://www.zakonyprolidi.cz/cs/2000-247"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#047857] hover:underline"
              aria-label="Přečíst zákon č. 247/2000 Sb. na zákonyprolidi.cz (otevře se v novém okně)"
            >
              Celý zákon na zákonyprolidi.cz
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </FadeIn>
        </div>
      </section>

      <ReadyToDriveSection />
    </main>
  );
}
