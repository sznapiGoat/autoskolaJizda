import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Star } from "lucide-react";
import { SITE } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

const POINTS = [
  "Klidný instruktor, který vás nikdy netlačí do tempa, na které nejste připravení.",
  "Moderní klimatizovaná vozidla a jízdy plánované flexibilně dle vašich možností.",
  "Provázíme vás od první jízdy až po složení zkoušky na magistrátu.",
];

export default function ApproachSection() {
  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="approach-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image stack */}
          <FadeIn direction="left" className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/stock-instruktor.jpg"
                alt="Instruktor autoškoly trpělivě provází žákyni za volantem během výcvikové jízdy"
                width={1600}
                height={1067}
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl"
              />
            </div>

            {/* Floating inset — keys handover */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 w-36 sm:w-44 overflow-hidden rounded-xl shadow-xl border-4 border-white hidden sm:block">
              <Image
                src="/images/stock-predani-klicu.jpg"
                alt="Předání klíčů od vozu novému řidiči"
                width={1600}
                height={1067}
                className="w-full h-auto object-cover"
                sizes="176px"
              />
            </div>

            {/* Rating badge */}
            <div className="absolute -top-4 -left-3 sm:-left-5 bg-white rounded-xl shadow-lg border border-[#e5e7eb] px-4 py-3 flex items-center gap-3">
              <p className="text-2xl font-extrabold text-[#111827] leading-none">
                {SITE.googleRating.toFixed(1)}
              </p>
              <div>
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} className="fill-gold text-gold" />
                  ))}
                </span>
                <p className="text-[11px] text-[#6b7280] mt-0.5">{SITE.reviewCount} recenzí</p>
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right">
            <p className="text-sm font-semibold text-[#047857] uppercase tracking-widest mb-3">
              Jak učíme
            </p>
            <h2
              id="approach-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111827] tracking-tight leading-[1.08] mb-6"
            >
              Výcvik, který vás dovede{" "}
              <span className="font-serif italic font-normal text-[#047857]">
                ke zkoušce v klidu
              </span>
            </h2>
            <p className="text-[1.0625rem] text-[#4b5563] leading-relaxed mb-8 max-w-md">
              Každý se učí jinak. Místo tlaku a stresu vás vedeme vlastním tempem,
              krok za krokem, dokud si za volantem nebudete jistí.
            </p>

            <ul className="space-y-4 mb-9">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#f0fdf4]"
                  >
                    <Check size={14} className="text-[#047857]" />
                  </span>
                  <span className="text-[0.9375rem] text-[#374151] leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/kurzy"
              className="group inline-flex items-center gap-2 bg-[#047857] text-white text-[1rem] font-semibold px-7 py-3.5 rounded-lg shadow-sm hover:bg-[#065f46] hover:shadow-md transition-all hover:gap-3"
            >
              Prohlédnout kurzy
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
