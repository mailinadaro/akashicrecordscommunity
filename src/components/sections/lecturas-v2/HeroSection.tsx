import Image from "next/image";
import { ArrowDown, Sparkles } from "lucide-react";
import type { LecturaHeroContent } from "@/config/pages/lecturas-v2.config";

export interface HeroSectionProps {
  readonly content: LecturaHeroContent;
}

export default function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="lecturas-v2-hero-heading"
      className="w-full bg-[#FBF9F5] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial copy column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p
              data-v2-hero
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6F1E]"
            >
              <Sparkles
                className="w-3.5 h-3.5 text-[#D4AF37] shrink-0"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{content.kicker}</span>
            </p>

            <h1
              id="lecturas-v2-hero-heading"
              data-v2-hero
              className="mt-5 font-display text-[2.25rem] sm:text-[2.85rem] lg:text-[3.4rem] leading-[1.12] tracking-[-0.02em] text-[#2D2D2D] font-medium pb-1"
            >
              {content.title}
            </h1>

            <p
              data-v2-hero
              className="mt-5 text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-[#2D2D2D]/80 max-w-[60ch] font-light"
            >
              {content.subtitle}
            </p>

            <div data-v2-hero className="mt-8 w-full sm:w-auto">
              <a
                href={content.primaryCtaHref}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#C26D53] px-7 py-3.5 text-sm sm:text-[15px] font-semibold tracking-wide text-white whitespace-nowrap transition-all duration-200 hover:bg-[#A85942] active:scale-[0.98] shadow-[0_6px_20px_rgba(194,109,83,0.18)]"
              >
                <span>{content.primaryCtaLabel}</span>
                <ArrowDown
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>

            <p
              data-v2-hero
              className="mt-5 text-xs sm:text-[13px] leading-relaxed text-[#556453] font-medium"
            >
              {content.trustMicrocopy}
            </p>
          </div>

          {/* Framed natural-light portrait column */}
          <div data-v2-hero className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-xl border border-[#E8E4DD] bg-[#FAF7F2] p-2.5 shadow-[0_14px_40px_rgba(45,45,45,0.06)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F3EFE8]">
                <Image
                  src={content.portraitSrc}
                  alt={content.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
