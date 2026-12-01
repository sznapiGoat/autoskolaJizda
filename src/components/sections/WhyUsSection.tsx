import { WHY_US } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { cz } from "@/lib/utils";

export default function WhyUsSection() {
  return (
    <section
      id="proc-my"
      className="border-t border-[#e5e7eb] bg-white py-20 sm:py-28"
      aria-labelledby="whyus-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <FadeIn direction="up" className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2
              id="whyus-heading"
              className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl"
            >
              Co dostanete navíc
            </h2>
            <p className="mt-4 max-w-sm text-[1.0625rem] leading-relaxed text-[#4b5563]">
              {cz("Věci, které u nás nemusíte řešit ani doplácet.")}
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.06}
          className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8"
        >
          {WHY_US.map((item) => (
            <StaggerItem key={item.id}>
              <div className="border-l-2 border-[#047857] pl-5">
                <h3 className="mb-2 text-lg font-semibold leading-snug text-[#111827]">
                  {cz(item.title)}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-[#4b5563]">{cz(item.body)}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
