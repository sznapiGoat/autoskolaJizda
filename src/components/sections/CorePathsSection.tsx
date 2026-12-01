import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LANGUAGES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function CorePathsSection() {
  return (
    <section className="bg-[#f9fafb] py-20 sm:py-28" aria-labelledby="paths-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up" className="mb-12 max-w-2xl">
          <h2
            id="paths-heading"
            className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl"
          >
            Vyberte si kurz
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Group B course, the real school car */}
          <FadeIn direction="up" className="lg:col-span-7">
            <Link
              href="/kurzy"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white transition-colors hover:border-[#047857]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#e5e7eb]">
                <Image
                  src="/images/real-fabia-leto.jpg"
                  alt="Výcvikové vozidlo Autoškoly Jízda, modrá Škoda Fabia s označením L"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 640px"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3 className="mb-3 text-2xl font-bold text-[#111827]">Kurz skupiny B</h3>
                <p className="max-w-[52ch] flex-1 text-[0.9375rem] leading-relaxed text-[#4b5563]">
                  Kompletní kurz od zápisu po zkoušku na magistrátu. Teorie na učebně,
                  jízdy ráno, odpoledne i&nbsp;večer podle vašich možností.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
                  Prohlédnout kurzy
                  <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </FadeIn>

          {/* Foreign-language teaching: the languages themselves are the visual */}
          <FadeIn direction="up" delay={0.1} className="lg:col-span-5">
            <Link
              href="/exclusive"
              className="group flex h-full flex-col rounded-2xl bg-[#064e3b] p-7 text-white transition-colors hover:bg-[#065f46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 sm:p-8"
            >
              <ul className="mb-8 flex flex-col gap-1" aria-label="Jazyky výuky">
                {LANGUAGES.map((lang) => (
                  <li
                    key={lang.code}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5 last:border-b-0"
                  >
                    <span
                      lang={lang.code}
                      dir={lang.dir}
                      className="text-2xl font-semibold leading-tight sm:text-[1.75rem]"
                    >
                      {lang.native}
                    </span>
                    <span className="text-sm text-[#a7f3d0]">{lang.name}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mb-3 text-2xl font-bold text-white">Výuka v&nbsp;cizím jazyce</h3>
              <p className="flex-1 text-[0.9375rem] leading-relaxed text-[#d1fae5]">
                Tlumočník je v&nbsp;ceně, od teorie přes jízdy až po zkoušku.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Ceny a&nbsp;podmínky
                <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
