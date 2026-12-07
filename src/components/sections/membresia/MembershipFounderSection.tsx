import React from "react";
import Image from "next/image";
import FounderScrollWrapper from "@/components/animations/FounderScrollWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { TAMARA_MEMBERSHIP_BIO } from "@/data/almaPresenteData";

interface FounderAct {
  readonly id: string;
  readonly numeral: string;
  readonly label: string;
  readonly kind: "paragraphs" | "quote";
  readonly paragraphs?: readonly string[];
  readonly quote?: string;
}

export default function MembershipFounderSection() {
  const { heading, image, imageAlt, chapters, quote } = TAMARA_MEMBERSHIP_BIO;

  const acts: readonly FounderAct[] = [
    ...chapters.map((chapter, index) => ({
      id: chapter.id,
      numeral: String(index + 1).padStart(2, "0"),
      label: chapter.label,
      kind: "paragraphs" as const,
      paragraphs: chapter.paragraphs,
    })),
    {
      id: "filosofia",
      numeral: String(chapters.length + 1).padStart(2, "0"),
      label: "Mi visión",
      kind: "quote" as const,
      quote,
    },
  ];

  const totalLabel = String(acts.length).padStart(2, "0");

  return (
    <section
      id="tamara"
      aria-labelledby="tamara-heading"
      className="relative w-full bg-surface-tertiary/75 text-text-primary border-t border-b border-border-default overflow-x-clip py-20 sm:py-24 lg:py-16"
    >
      <FounderScrollWrapper>
        {/* Pista de scroll en desktop para los 3 actos excluyentes manteniendo retrato + columna fijos */}
        <div data-founder-runway className="relative w-full lg:h-[260vh]">
          <div className="lg:sticky lg:top-0 lg:min-h-[100dvh] lg:flex lg:items-center lg:py-20 xl:py-24">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
                {/* Columna 1: Retrato editorial sticky de Tamara */}
                <div className="lg:col-span-5 flex items-center justify-center">
                  <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] aspect-[4/5] lg:h-[min(68dvh,540px)] lg:w-auto rounded-3xl overflow-hidden shadow-2xl shadow-plum-950/15 border border-border-default/70 bg-surface-secondary">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(max-width: 1024px) 380px, 440px"
                      style={{ objectPosition: "center 20%" }}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Columna 2: Titular + 3 actos secuenciales (solo 1 visible por vez) */}
                <div className="lg:col-span-7 min-w-0 flex flex-col justify-center">
                  <h2
                    id="tamara-heading"
                    className="type-h2 text-plum-950 mb-7 sm:mb-8 lg:mb-10"
                  >
                    {heading}
                  </h2>

                  {/* Desktop (>= 1024px): Slot único superpuesto con 1 solo acto visible por vez */}
                  <div className="hidden lg:block">
                    <div className="grid grid-cols-1 grid-rows-1 min-h-[300px] items-center">
                      {acts.map((act, index) => (
                        <article
                          key={act.id}
                          data-founder-act={index}
                          className={`col-start-1 row-start-1 flex flex-col justify-center will-change-transform ${
                            index === 0
                              ? "opacity-100"
                              : "opacity-0 invisible pointer-events-none"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 type-label text-gold-700 mb-4">
                            <span>{act.numeral} / {totalLabel}</span>
                            <span className="text-gold-400">·</span>
                            <span>{act.label}</span>
                          </span>

                          {act.kind === "paragraphs" && act.paragraphs ? (
                            <div className="space-y-4 type-body text-plum-600 max-w-[54ch]">
                              {act.paragraphs.map((paragraph) => (
                                <p key={paragraph}>
                                  <RichText
                                    text={paragraph}
                                    strongClassName="font-semibold text-plum-950"
                                  />
                                </p>
                              ))}
                            </div>
                          ) : (
                            <div className="max-w-[46ch] py-2">
                              <blockquote className="border-l-2 border-l-gold-500 pl-6 font-display italic text-2xl xl:text-[2rem] text-plum-950 font-normal leading-[1.32]">
                                &ldquo;{act.quote}&rdquo;
                              </blockquote>
                              <p className="mt-5 pl-6 type-label text-gold-700">
                                Tamara Ciriza · Fundadora de Alma Presente
                              </p>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>

                  {/* Mobile / Tablet (< 1024px): Carrusel horizontal táctil (1 acto en foco por vez) */}
                  <div className="lg:hidden">
                    <div className="flex gap-4 overflow-x-auto overscroll-x-contain max-w-full snap-x snap-mandatory pb-3">
                      {acts.map((act) => (
                        <article
                          key={act.id}
                          className="snap-center shrink-0 w-[86vw] max-w-[360px] sm:w-[72vw] sm:max-w-[480px] rounded-3xl bg-surface-page border border-border-default p-6 shadow-xs flex flex-col justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-border-default/80">
                              <span className="type-label text-gold-700">
                                {act.label}
                              </span>
                              <span className="type-label text-plum-600/75">
                                {act.numeral} / {totalLabel}
                              </span>
                            </div>

                            {act.kind === "paragraphs" && act.paragraphs ? (
                              <div className="space-y-3.5 type-body text-plum-600">
                                {act.paragraphs.map((paragraph) => (
                                  <p key={paragraph}>
                                    <RichText
                                      text={paragraph}
                                      strongClassName="font-semibold text-plum-950"
                                    />
                                  </p>
                                ))}
                              </div>
                            ) : (
                              <div className="py-4">
                                <blockquote className="border-l-2 border-l-gold-500 pl-4 font-display italic text-xl sm:text-2xl text-plum-950 leading-snug">
                                  &ldquo;{act.quote}&rdquo;
                                </blockquote>
                                <p className="mt-4 pl-4 type-label text-gold-700">
                                  Tamara Ciriza
                                </p>
                              </div>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>

                    <p className="mt-2 type-label text-plum-600/80">
                      Desliza hacia el costado · {totalLabel} partes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FounderScrollWrapper>
    </section>
  );
}
