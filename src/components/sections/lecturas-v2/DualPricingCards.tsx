import { Check, Clock, MessageCircle, Sparkles, Compass } from "lucide-react";
import type { DualPricingContent } from "@/config/pages/lecturas-v2.config";

export interface DualPricingCardsProps {
  readonly content: DualPricingContent;
}

export default function DualPricingCards({ content }: DualPricingCardsProps) {
  return (
    <section
      id={content.sectionId}
      aria-labelledby="lecturas-v2-pricing-heading"
      className="w-full bg-[#FBF9F5] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial py-20 sm:py-24 lg:py-28">
        {/* Section Header */}
        <div data-v2-reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="lecturas-v2-pricing-heading"
            className="font-display text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] leading-[1.14] tracking-[-0.015em] text-[#2D2D2D] font-medium"
          >
            {content.sectionTitle}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#2D2D2D]/80 font-light">
            {content.sectionSubtitle}
          </p>
        </div>

        {/* Side-by-side comparison cards */}
        <div
          data-v2-stagger-group
          className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
        >
          {content.cards.map((card) => (
            <article
              key={card.id}
              data-v2-stagger-item
              className={`relative flex flex-col justify-between rounded-xl border p-7 sm:p-9 transition-shadow duration-200 ${
                card.featured
                  ? "border-[#D4AF37]/60 bg-[#FAF7F2] shadow-[0_14px_38px_rgba(45,45,45,0.06)]"
                  : "border-[#E8E4DD] bg-[#FFFFFF] shadow-[0_4px_20px_rgba(45,45,45,0.03)]"
              }`}
            >
              {card.featured ? (
                <div
                  className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-[#D4AF37]"
                  aria-hidden="true"
                />
              ) : null}

              <div>
                {/* Badge + duration row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                      card.featured
                        ? "bg-[#D4AF37]/15 text-[#7A5E14]"
                        : "bg-[#7C8B7A]/15 text-[#4E5C4C]"
                    }`}
                  >
                    {card.featured ? (
                      <Sparkles
                        className="w-3 h-3 text-[#B69024] shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    ) : (
                      <Compass
                        className="w-3 h-3 text-[#7C8B7A] shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    )}
                    <span>{card.badge}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D2D2D]/75">
                    <Clock
                      className="w-3.5 h-3.5 text-[#7C8B7A] shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{card.duration}</span>
                  </span>
                </div>

                {/* Title & summary */}
                <h3 className="mt-6 font-display text-[2rem] sm:text-[2.25rem] leading-[1.15] text-[#2D2D2D] font-medium">
                  {card.title}
                </h3>

                <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.7] text-[#2D2D2D]/80 font-light">
                  {card.summary}
                </p>

                {/* Pricing block */}
                <div className="mt-6 rounded-lg border border-[#E8E4DD] bg-[#FFFFFF] px-5 py-4">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="font-display text-3xl sm:text-[2.35rem] leading-none font-semibold text-[#2D2D2D]">
                      {card.priceMxn}
                    </span>
                    <span className="text-sm font-medium text-[#2D2D2D]/65">
                      / {card.priceUsd}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#556453]">
                    {content.paymentNote}
                    {card.durationNote ? ` · ${card.durationNote}` : ""}
                  </p>
                </div>

                {/* Ideal for list */}
                <div className="mt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2D2D2D]/70">
                    Ideal si…
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {card.idealForList.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2D2D2D]/85"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Includes list */}
                <div className="mt-6 border-t border-[#E8E4DD] pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2D2D2D]/70">
                    Qué incluye
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {card.includesList.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2D2D2D]/85"
                      >
                        <Check
                          className="w-4 h-4 text-[#7C8B7A] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Primary WhatsApp CTA */}
              <div className="mt-8 pt-2">
                <a
                  href={card.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C26D53] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#A85942] active:scale-[0.98]"
                >
                  <MessageCircle
                    className="w-4 h-4 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>{card.ctaLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Consultative undecided exit */}
        <div
          data-v2-reveal
          className="mx-auto mt-10 max-w-2xl rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] px-6 py-5 text-center"
        >
          <p className="text-sm sm:text-[15px] text-[#2D2D2D]/85">
            {content.undecidedQuestion}
          </p>
          <a
            href={content.undecidedCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 text-sm sm:text-[15px] font-semibold text-[#A85942] underline underline-offset-4 decoration-[#C26D53]/50 hover:text-[#2D2D2D] hover:decoration-[#2D2D2D] transition-colors"
          >
            <MessageCircle
              className="w-4 h-4 shrink-0 text-[#C26D53]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span>{content.undecidedCtaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
