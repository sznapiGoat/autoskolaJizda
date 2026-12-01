import Image from "next/image";
import { Star } from "lucide-react";
import { TESTIMONIALS, SITE } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { TextReveal } from "@/components/ui/motion/TextReveal";
import { cz, formatRating } from "@/lib/utils";

// Curated, varied selection (calm approach, fear → enjoyment, foreign students)
const FEATURED_IDS = [1, 3, 4, 8];
const FEATURED = FEATURED_IDS.map((id) => TESTIMONIALS.find((t) => t.id === id)).filter(
  (t): t is (typeof TESTIMONIALS)[number] => Boolean(t)
);

const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/search/Autoškola+Jízda+Rakovník";

function GoogleG({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18c-.44-1.32-.69-2.73-.69-4.18s.25-2.86.69-4.18v-5.7H4.34A21.97 21.97 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 9.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 3.13 29.93 1 24 1 15.4 1 7.96 5.93 4.34 13.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

function StarRow({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${count} z 5 hvězd`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-gold text-gold" aria-hidden="true" />
      ))}
    </span>
  );
}

function Review({ review }: { review: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="flex h-full flex-col gap-4 rounded-2xl border border-[#d1fae5] bg-white p-6">
      <StarRow count={review.rating} />
      <blockquote className="flex-1 text-[0.9375rem] leading-relaxed text-[#374151]">
        „{cz(review.text)}“
      </blockquote>
      <figcaption className="text-sm">
        <span className="font-semibold text-[#111827]">{review.name}</span>
        <span className="text-[#6b7280]">
          {", "}
          <time dateTime={review.date}>
            {new Date(review.date + "-01").toLocaleDateString("cs-CZ", {
              month: "long",
              year: "numeric",
            })}
          </time>
        </span>
      </figcaption>
    </figure>
  );
}

function Photo({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl bg-[#d1fae5]">
      <Image src={src} alt={alt} width={w} height={h} className="h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 380px" />
    </div>
  );
}

export default function TestimonialsSection() {
  const [r1, r2, r3, r4] = FEATURED;

  return (
    <section
      id="recenze"
      className="bg-[#f0fdf4] py-20 sm:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn direction="none" className="mb-12 max-w-2xl">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#047857]">
            <GoogleG size={16} /> Google recenze
          </p>
          <TextReveal
            as="h2"
            id="testimonials-heading"
            stagger={0.05}
            className="text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl"
          >
            {`${SITE.reviewCount} recenzí, průměr ${formatRating(SITE.googleRating)}`}
          </TextReveal>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#4b5563]">
            {cz("Každou si můžete přečíst na Google. Tady je pár z nich a pár našich absolventů.")}
          </p>
        </FadeIn>

        {/* Real graduates woven between real reviews */}
        <StaggerContainer staggerDelay={0.07} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StaggerItem className="h-full">
            <Photo src="/images/real-absolventi-auto.jpg" alt="Dva absolventi Autoškoly Jízda s palcem nahoru u výcvikového vozu" w={640} h={480} />
          </StaggerItem>
          {r1 && <StaggerItem className="h-full"><Review review={r1} /></StaggerItem>}
          {r2 && <StaggerItem className="h-full"><Review review={r2} /></StaggerItem>}
          {r3 && <StaggerItem className="h-full"><Review review={r3} /></StaggerItem>}
          {r4 && <StaggerItem className="h-full"><Review review={r4} /></StaggerItem>}
          <StaggerItem className="h-full">
            <Photo src="/images/real-absolvent-les.jpg" alt="Absolvent Autoškoly Jízda ukazuje na výcvikové auto po úspěšné zkoušce" w={960} h={720} />
          </StaggerItem>
        </StaggerContainer>

        <FadeIn direction="up" className="mt-10">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#d1d5db] bg-white px-6 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#9ca3af] hover:bg-[#f9fafb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2"
          >
            <GoogleG size={16} />
            Všech {SITE.reviewCount} recenzí na Google
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
