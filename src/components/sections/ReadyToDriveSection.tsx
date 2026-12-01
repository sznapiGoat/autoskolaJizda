import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function ReadyToDriveSection() {
  return (
    <section className="bg-[#064e3b]" aria-labelledby="ready-heading">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12 lg:px-8">
        <FadeIn direction="up" className="lg:col-span-7">
          <h2
            id="ready-heading"
            className="mb-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl"
          >
            Zavolejte a&nbsp;domluvíme první jízdu
          </h2>
          <p className="max-w-md text-[1.0625rem] leading-relaxed text-[#d1fae5]">
            Zapíšeme vás do nejbližšího volného termínu. Volat můžete kdykoliv,
            i&nbsp;o&nbsp;víkendu.
          </p>
        </FadeIn>

        <FadeIn direction="up" delay={0.1} className="lg:col-span-5 lg:text-right">
          <a
            href={`tel:${SITE.phonePlain}`}
            className="block text-4xl font-extrabold tracking-tight text-white underline decoration-white/30 decoration-2 underline-offset-8 transition-colors hover:decoration-white sm:text-5xl"
          >
            {SITE.phone.replace("+420 ", "")}
          </a>
          <Link
            href="/kontakt"
            className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#a7f3d0] transition-colors hover:text-white"
          >
            Nebo napište zprávu
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
