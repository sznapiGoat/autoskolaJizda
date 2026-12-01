import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { SITE } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { cz } from "@/lib/utils";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktujte Autoškolu Jízda v Rakovníku. Telefon +420 728 492 692, Husovo náměstí 2347, 3. patro. Zapište se dnes.",
};

const MAP_EMBED =
  "https://maps.google.com/maps?q=Auto%C5%A1kola+J%C3%ADzda+Rakovn%C3%ADk&output=embed&z=16&hl=cs";

const HOURS = [
  { day: "Pondělí až čtvrtek", time: "7:30 - 16:30" },
  { day: "Pátek", time: "7:30 - 15:00" },
  { day: "Sobota a neděle", time: "Dle dohody" },
];

export default function KontaktPage() {
  return (
    <main id="main-content">
      <section className="bg-white pb-20 pt-28 sm:pb-28 sm:pt-32" aria-labelledby="kontakt-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          {/* Left: how to reach us */}
          <FadeIn direction="up" className="lg:col-span-5">
            <h1
              id="kontakt-heading"
              className="text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] text-[#111827] sm:text-5xl lg:text-6xl"
            >
              Kontakt
            </h1>
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-[#4b5563] sm:text-lg">
              {cz("Nejrychlejší je zavolat. Volat můžete kdykoliv, i o víkendu.")}
            </p>

            <a
              href={`tel:${SITE.phonePlain}`}
              className="mt-8 block text-4xl font-extrabold tracking-tight text-[#111827] underline decoration-[#047857]/30 decoration-2 underline-offset-8 transition-colors hover:decoration-[#047857] sm:text-5xl"
              aria-label={`Zavolat na číslo ${SITE.phone}`}
            >
              {SITE.phone}
            </a>

            <dl className="mt-10 flex flex-col gap-6 text-base">
              <div>
                <dt className="text-sm text-[#6b7280]">E-mail</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#111827] hover:text-[#047857]"
                  >
                    <Mail size={16} aria-hidden="true" className="text-[#047857]" />
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[#6b7280]">Učebna a kancelář</dt>
                <dd className="mt-1">
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 font-semibold text-[#111827] hover:text-[#047857]"
                  >
                    <MapPin size={16} aria-hidden="true" className="mt-1 shrink-0 text-[#047857]" />
                    <address className="not-italic">
                      {SITE.address}
                      <br />
                      {SITE.zip} {SITE.city}
                    </address>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[#6b7280]">Úřední hodiny</dt>
                <dd className="mt-2">
                  <dl className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
                    {HOURS.map(({ day, time }) => (
                      <div key={day} className="flex justify-between gap-6 py-2.5 text-[0.9375rem]">
                        <dt className="text-[#374151]">{day}</dt>
                        <dd className="font-semibold text-[#111827]">{time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-sm text-[#6b7280]">
                    {cz("Jízdy probíhají od rána do večera podle vašich možností.")}
                  </p>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[#6b7280]">Bankovní spojení</dt>
                <dd className="mt-1 font-semibold text-[#111827]">
                  {SITE.bankAccount} <span className="font-normal text-[#4b5563]">({SITE.bankName})</span>
                </dd>
              </div>
            </dl>
          </FadeIn>

          {/* Right: form, then map */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <FadeIn direction="up" delay={0.1}>
              <div className="rounded-2xl bg-[#f0fdf4] p-6 sm:p-8">
                <h2 className="mb-6 text-2xl font-bold text-[#111827]">Napište nám</h2>
                <ContactForm />
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.15}>
              <div className="h-[300px] overflow-hidden rounded-2xl border border-[#e5e7eb]">
                <iframe
                  title="Mapa: Autoškola Jízda, Rakovník"
                  src={MAP_EMBED}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Traffic psychologist: a real reason people call */}
      <section className="border-t border-[#e5e7eb] bg-white py-14" aria-labelledby="psycholog-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="max-w-2xl">
            <h2 id="psycholog-heading" className="text-xl font-bold text-[#111827]">
              Dopravní psycholog
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#4b5563]">
              {cz(
                "Externě spolupracujeme s dopravním psychologem a dopravně-psychologické vyšetření zajistíme za vás. Hodí se třeba při vracení řidičského průkazu."
              )}
            </p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
