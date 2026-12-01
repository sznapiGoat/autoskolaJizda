import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PRICING_TIERS } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { cn, cz } from "@/lib/utils";
import PageHero, { buttonPrimary } from "@/components/sections/PageHero";
import NativeLanguages from "@/components/sections/NativeLanguages";
import ReadyToDriveSection from "@/components/sections/ReadyToDriveSection";

export const metadata: Metadata = {
  title: "Výuka v cizím jazyce",
  description:
    "Výcvik řidičského průkazu skupiny B v arabštině, vietnamštině, ruštině, angličtině nebo čínštině. Rakovník. Tlumočník zajištěn na celý kurz.",
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency: "CZK",
    maximumFractionDigits: 0,
  }).format(price);
}

const premiumTiers = PRICING_TIERS.filter((t) => t.id === "exclusive" || t.id === "vip");

const PROCESS = [
  { step: "01", text: "Kontaktujte nás a sdělte preferovaný jazyk a termín" },
  { step: "02", text: "Zajistíme tlumočníka pro výuku i zkoušky" },
  { step: "03", text: "Přizpůsobíme rozvrh prioritním termínům" },
  { step: "04", text: "Doprovázíme vás i na magistrát při zkouškách" },
];

export default function ExclusivePage() {
  return (
    <main id="main-content">
      <PageHero
        id="exclusive-heading"
        title={"Výcvik v\u00a0cizím jazyce"}
        lead={cz(
          "Specializujeme se na řidiče-cizince. Tlumočníka zajistíme na celý výcvik i na zkoušku na magistrátu."
        )}
        actions={
          <Link href="/kontakt" className={buttonPrimary}>
            Mám zájem
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        }
        aside={
          <div className="rounded-2xl bg-[#064e3b] p-7 sm:p-9">
            <NativeLanguages size="lg" />
          </div>
        }
      />

      {/* Process */}
      <section className="bg-[#f9fafb] py-20 sm:py-24" aria-labelledby="process-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="max-w-2xl mb-12">
            <h2
              id="process-heading"
              className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl"
            >
              Vše zařídíme za vás
            </h2>
          </FadeIn>
          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(({ step, text }) => (
              <StaggerItem key={step}>
                <div className="border-t-2 border-[#047857] pt-4">
                  <p className="text-sm font-semibold text-[#047857]">{Number(step)}.</p>
                  <p className="mt-1.5 text-base font-semibold leading-snug text-[#111827]">{cz(text)}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Pricing: Exclusive + VIP */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="exclusive-pricing-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up" className="max-w-2xl mb-14">
            <h2
              id="exclusive-pricing-heading"
              className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl"
            >
              Exclusive & VIP balíčky
            </h2>
            <p className="mt-4 text-[1.0625rem] text-[#6b7280] leading-relaxed">
              {cz("V ceně jsou učební materiály, tlumočení a doprovod na zkoušku.")}
            </p>
          </FadeIn>

          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            {premiumTiers.map((tier) => {
              const dark = tier.id === "vip";
              return (
                <StaggerItem key={tier.id}>
                  <article
                    className={cn(
                      "relative flex flex-col rounded-2xl border p-8 h-full",
                      dark
                        ? "border-[#064e3b] bg-[#064e3b] text-white"
                        : "border-[#047857] bg-white ring-1 ring-[#047857]"
                    )}
                  >
                    {tier.badge && (
                      <div className="absolute -top-3 left-6">
                        <span
                          className={cn(
                            "text-[11px] font-semibold px-2.5 py-0.5 rounded-full",
                            dark ? "bg-[#a7f3d0] text-[#064e3b]" : "bg-[#047857] text-white"
                          )}
                        >
                          {tier.badge}
                        </span>
                      </div>
                    )}
                    <p
                      className={cn(
                        "text-xs font-semibold uppercase tracking-widest mb-1",
                        dark ? "text-[#a7f3d0]" : "text-[#6b7280]"
                      )}
                    >
                      Skupina B, cizí jazyk
                    </p>
                    <h3 className={cn("text-2xl font-bold mb-3", dark ? "text-white" : "text-[#111827]")}>
                      {tier.name}
                    </h3>
                    <p
                      className={cn(
                        "text-[2.25rem] font-extrabold leading-none mb-2",
                        dark ? "text-white" : "text-[#111827]"
                      )}
                    >
                      {formatPrice(tier.price)}
                    </p>
                    <p className={cn("text-sm mb-6 leading-relaxed", dark ? "text-[#d1fae5]" : "text-[#6b7280]")}>
                      {tier.description}
                    </p>

                    <ul className="flex flex-col gap-2.5 mb-8" aria-label="Součásti kurzu">
                      {tier.features.map((f) => (
                        <li
                          key={f}
                          className={cn("flex items-start gap-2.5 text-sm", dark ? "text-white" : "text-[#374151]")}
                        >
                          <Check
                            size={15}
                            className={cn("mt-0.5 shrink-0", dark ? "text-[#6ee7b7]" : "text-[#047857]")}
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/kontakt"
                      className={cn(
                        "mt-auto block text-center text-sm font-semibold py-3 px-4 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                        dark
                          ? "bg-white text-[#065f46] hover:bg-[#ecfdf5] focus-visible:ring-white"
                          : "bg-[#047857] text-white hover:bg-[#065f46] focus-visible:ring-[#047857]"
                      )}
                    >
                      Mám zájem
                    </Link>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <FadeIn direction="up" className="mt-10">
            <p className="text-sm text-[#6b7280]">
              Hledáte standardní kurz skupiny B?{" "}
              <Link href="/kurzy" className="text-[#047857] font-semibold hover:underline">
                Prohlédněte si ceník Basic a Standard
              </Link>
            </p>
          </FadeIn>
        </div>
      </section>

      <ReadyToDriveSection />
    </main>
  );
}
