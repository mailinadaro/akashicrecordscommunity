import { MessageCircle } from "lucide-react";
import type { FinalCtaBannerContent } from "@/config/pages/lecturas-v2.config";

export interface FinalCtaBannerProps {
  readonly content: FinalCtaBannerContent;
}

export default function FinalCtaBanner({ content }: FinalCtaBannerProps) {
  return (
    <section
      aria-labelledby="lecturas-v2-final-cta-heading"
      className="w-full bg-[#FAF7F2] text-[#2D2D2D]"
    >
      <div className="container-editorial py-20 sm:py-24">
        <div
          data-v2-reveal
          className="mx-auto max-w-3xl rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] px-7 py-12 sm:px-12 sm:py-16 text-center shadow-[0_10px_32px_rgba(45,45,45,0.04)]"
        >
          <div
            className="mx-auto mb-6 h-px w-12 bg-[#D4AF37]"
            aria-hidden="true"
          />

          <h2
            id="lecturas-v2-final-cta-heading"
            className="font-display text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] leading-[1.15] tracking-[-0.015em] text-[#2D2D2D] font-medium"
          >
            {content.title}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] sm:text-base leading-[1.7] text-[#2D2D2D]/80 font-light">
            {content.subtitle}
          </p>

          <div className="mt-8">
            <a
              href={content.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#C26D53] px-7 py-3.5 text-sm sm:text-[15px] font-semibold tracking-wide text-white whitespace-nowrap transition-all duration-200 hover:bg-[#A85942] active:scale-[0.98] shadow-[0_6px_20px_rgba(194,109,83,0.18)]"
            >
              <MessageCircle
                className="w-4 h-4 shrink-0"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{content.ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
