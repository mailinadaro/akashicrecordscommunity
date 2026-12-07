import React from "react";
import Image from "next/image";
import { Check, Minus } from "lucide-react";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { FIT_FILTER } from "@/data/almaPresenteData";

export default function MembershipFitFilter() {
  return (
    <section
      id="para-quien-es"
      aria-labelledby="fit-filter-heading"
      className="relative w-full bg-surface-page text-text-primary py-20 sm:py-24 lg:py-28 border-t border-border-default overflow-x-clip"
    >
      <MembershipRevealWrapper>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Encabezado compacto */}
          <div data-membership-reveal className="max-w-2xl mb-10 sm:mb-12">
            <h2
              id="fit-filter-heading"
              className="type-h2 text-plum-950 mb-3.5"
            >
              {FIT_FILTER.heading}
            </h2>
            <p className="type-lead text-plum-600 max-w-[54ch]">
              <RichText text={FIT_FILTER.intro} strongClassName="font-semibold text-plum-950" />
            </p>
          </div>

          {/* Díptico comparativo 50/50 (ancho óptimo ~50ch por línea) */}
          <div
            data-membership-stagger
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch"
          >
            {/* Columna SÍ */}
            <article
              data-membership-item
              className="rounded-3xl bg-surface-secondary border border-gold-400/50 overflow-hidden shadow-lg shadow-plum-950/[0.04] flex flex-col"
            >
              <div className="relative w-full h-44 sm:h-48 lg:h-52 overflow-hidden bg-surface-tertiary">
                <Image
                  src={FIT_FILTER.yesImage.src}
                  alt={FIT_FILTER.yesImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-plum-950/75 via-plum-950/20 to-transparent"
                />
                <div className="absolute bottom-3.5 left-5 sm:left-7 right-5 flex items-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold-500 text-plum-950 px-3.5 py-1 text-[11px] font-sans uppercase tracking-[0.16em] font-bold shadow-xs">
                    <Check className="w-3 h-3 stroke-[2.75]" aria-hidden="true" />
                    <span>{FIT_FILTER.yesImage.label}</span>
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-9 flex flex-col gap-6 flex-1">
                <h3 className="type-h3 text-plum-950 pb-3.5 border-b border-border-default">
                  {FIT_FILTER.yesHeading}
                </h3>

                <ul className="space-y-4">
                  {FIT_FILTER.yesItems.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-gold-500 text-plum-950 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5 max-w-[46ch]">
                        <span className="font-body text-sm sm:text-[15px] font-semibold text-plum-950 leading-snug">
                          {item.title}
                        </span>
                        <span className="type-body text-plum-600">
                          {item.detail}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Columna NO */}
            <article
              data-membership-item
              className="rounded-3xl bg-surface-page border border-border-default overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-44 sm:h-48 lg:h-52 overflow-hidden bg-surface-tertiary">
                <Image
                  src={FIT_FILTER.noImage.src}
                  alt={FIT_FILTER.noImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center grayscale-[65%] contrast-[0.95] brightness-[0.94]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-plum-950/75 via-plum-950/25 to-plum-950/10"
                />
                <div className="absolute bottom-3.5 left-5 sm:left-7 right-5 flex items-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface-page/90 text-plum-950 border border-border-default backdrop-blur-xs px-3.5 py-1 text-[11px] font-sans uppercase tracking-[0.16em] font-semibold">
                    <Minus className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                    <span>{FIT_FILTER.noImage.label}</span>
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-9 flex flex-col gap-6 flex-1">
                <h3 className="type-h3 text-plum-950/80 pb-3.5 border-b border-border-default">
                  {FIT_FILTER.noHeading}
                </h3>

                <ul className="space-y-4">
                  {FIT_FILTER.noItems.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-surface-tertiary text-plum-600 border border-border-default flex items-center justify-center shrink-0 mt-0.5">
                        <Minus className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5 max-w-[46ch]">
                        <span className="font-body text-sm sm:text-[15px] font-semibold text-plum-950/90 leading-snug">
                          {item.title}
                        </span>
                        <span className="type-body text-plum-600">
                          {item.detail}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          {/* Declaración de cierre */}
          <div
            data-membership-reveal
            className="mt-8 rounded-3xl bg-surface-tertiary/75 border border-gold-400/35 px-6 py-6 sm:px-9 sm:py-7 lg:px-11 lg:py-8"
          >
            <p className="border-l-2 border-l-gold-500 pl-4 sm:pl-6 font-display italic text-xl sm:text-2xl lg:text-[1.55rem] text-plum-950 font-normal leading-[1.35] max-w-[58ch]">
              <RichText
                text={FIT_FILTER.closingStatement}
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
