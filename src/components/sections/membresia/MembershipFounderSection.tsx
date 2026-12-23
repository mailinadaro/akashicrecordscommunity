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
  const {
    heading,
    image,
    imageAlt,
    signatureName,
    signatureClosing,
    chapters,
    quote,
  } = TAMARA_MEMBERSHIP_BIO;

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
      className="relative w-full bg-surface-tertiary/75 text-text-primary border-t border-b border-border-default overflow-x-clip pt-16 pb-0 sm:pt-20 sm:pb-0 lg:py-0"
    >
      <FounderScrollWrapper>
        {/* Pista de scroll en desktop para los 3 actos excluyentes manteniendo retrato + columna fijos */}
        <div data-founder-runway className="relative w-full lg:h-[260vh]">
          <div className="lg:sticky lg:top-0 lg:min-h-[100dvh] lg:flex lg:items-end lg:pt-14 lg:pb-0">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-end">
                {/* Columna 1: Retrato PNG transparente frameless a todo el alto de la sección */}
                <div className="lg:col-span-5 flex items-end justify-center self-end">
                  <div className="relative w-full max-w-[380px] sm:max-w-[460px] lg:max-w-none aspect-[3/4] lg:aspect-auto lg:h-[88dvh] xl:h-[92dvh] max-h-[820px]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(max-width: 1024px) 460px, 560px"
                      className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(51,30,69,0.12)]"
                    />
                  </div>
                </div>

                {/* Columna 2: Titular + 3 actos secuenciales (solo 1 visible por vez) */}
                <div className="lg:col-span-7 min-w-0 flex flex-col justify-center self-center lg:pb-20 xl:pb-24">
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
                                {signatureName} · {signatureClosing}
                              </p>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>

                  {/* Mobile / Tablet (< 1024px): Flujo editorial vertical continuo */}
                  <div className="lg:hidden flex flex-col gap-7 sm:gap-8">
                    {acts.map((act, index) => (
                      <article
                        key={act.id}
                        className={
                          index > 0
                            ? "pt-7 sm:pt-8 border-t border-border-default/80"
                            : ""
                        }
                      >
                        <span className="inline-flex items-center gap-2 type-label text-gold-700 mb-3.5">
                          <span>{act.numeral} / {totalLabel}</span>
                          <span className="text-gold-400">·</span>
                          <span>{act.label}</span>
                        </span>

                        {act.kind === "paragraphs" && act.paragraphs ? (
                          <div className="space-y-3.5 type-body text-plum-600 max-w-[54ch]">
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
                          <div className="max-w-[46ch] pt-1">
                            <blockquote className="border-l-2 border-l-gold-500 pl-5 font-display italic text-xl sm:text-2xl text-plum-950 font-normal leading-snug">
                              &ldquo;{act.quote}&rdquo;
                            </blockquote>
                            <p className="mt-4 pl-5 type-label text-gold-700">
                              {signatureName} · {signatureClosing}
                            </p>
                          </div>
                        )}
                      </article>
                    ))}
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
