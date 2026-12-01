import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { cz } from "@/lib/utils";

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
          {/* Image */}
          <FadeIn direction="left" className="relative">
            <div className="relative overflow-hidden rounded-2xl">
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
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right">
            <h2
              id="approach-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111827] tracking-tight leading-[1.08] mb-6"
            >
              Výcvik, který vás dovede ke&nbsp;zkoušce v&nbsp;klidu
            </h2>
            <p className="text-[1.0625rem] text-[#4b5563] leading-relaxed mb-8 max-w-md">
              {cz("Každý se učí jinak. Místo tlaku a stresu vás vedeme vlastním tempem, krok za krokem, dokud si za volantem nebudete jistí.")}
            </p>

            <ul className="space-y-4 mb-9">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#047857]" />
                  <span className="text-base text-[#374151] leading-relaxed">
                    {cz(point)}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/kurzy"
              className="group inline-flex items-center gap-2 bg-[#047857] text-white text-[1rem] font-semibold px-7 py-3.5 rounded-lg shadow-sm hover:bg-[#065f46] transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2"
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
