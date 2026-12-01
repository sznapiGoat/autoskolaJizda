import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn, cz } from "@/lib/utils";

/**
 * Shared subpage header: left-aligned title + lead, optional actions,
 * optional right-hand visual. Keeps every subpage on one rhythm.
 */
export default function PageHero({
  id,
  title,
  lead,
  actions,
  aside,
  className,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("bg-white pb-16 pt-28 sm:pb-20 sm:pt-32", className)}
      aria-labelledby={id}
    >
      <div
        className={cn(
          "mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:px-8",
          aside && "lg:grid-cols-12 lg:gap-16"
        )}
      >
        <FadeIn direction="up" className={aside ? "lg:col-span-6" : "max-w-3xl"}>
          <h1
            id={id}
            className="text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] text-[#111827] sm:text-5xl lg:text-6xl"
          >
            {typeof title === "string" ? cz(title) : title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-[#4b5563] sm:text-lg">
              {typeof lead === "string" ? cz(lead) : lead}
            </p>
          )}
          {actions && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </FadeIn>

        {aside && (
          <FadeIn direction="up" delay={0.1} className="lg:col-span-6">
            {aside}
          </FadeIn>
        )}
      </div>
    </section>
  );
}

const BUTTON_BASE =
  "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-7 py-3.5 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 active:scale-[0.98]";

export const buttonPrimary = cn(BUTTON_BASE, "bg-[#047857] text-white hover:bg-[#065f46]");
export const buttonSecondary = cn(
  BUTTON_BASE,
  "border border-[#d1d5db] bg-white text-[#111827] hover:border-[#9ca3af] hover:bg-[#f9fafb]"
);
