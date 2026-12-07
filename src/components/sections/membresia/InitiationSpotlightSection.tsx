import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import { INITIATION_SPOTLIGHT } from "@/data/almaPresenteData";

export default function InitiationSpotlightSection() {
  const {
    bonusBadge,
    heading,
    editionLabel,
    datesLine,
    ctaLabel,
    ctaHref,
    footnote,
    imageSrc,
    imageAlt,
  } = INITIATION_SPOTLIGHT;

  return (
    <section
      id="iniciacion-experiencia"
      aria-labelledby="initiation-spotlight-heading"
      className="relative w-full bg-plum-950 text-gold-200 min-h-[580px] sm:min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden"
    >
      {/* Fotografía full-bleed de Tamara (encuadrada a la izquierda en desktop) */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-[24%_center] lg:object-left"
      />

      {/* Velos direccionales: dejan despejada a Tamara a la izquierda y elevan contraste a la derecha */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 bg-gradient-to-t from-plum-950/95 via-plum-950/72 to-plum-950/40 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 bg-gradient-to-l from-plum-950/96 via-plum-950/82 to-plum-950/15 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-plum-950/40 via-transparent to-plum-950/60 pointer-events-none"
      />

      <MembershipRevealWrapper className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Bloque editorial minimalista sobre la mitad derecha en desktop */}
            <div
              data-membership-reveal
              className="lg:col-start-6 lg:col-span-7 flex flex-col items-start gap-5 sm:gap-6 max-w-2xl"
            >
              {/* 1. Pill dorada de bonus de lanzamiento */}
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500 text-plum-950 font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] font-bold shadow-lg shadow-black/25">
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{bonusBadge}</span>
              </span>

              {/* 2. Pregunta titular minimalista */}
              <h2
                id="initiation-spotlight-heading"
                className="font-display italic text-3xl sm:text-4xl lg:text-[3.1rem] text-white font-normal leading-[1.14] pb-1 [text-wrap:balance] drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)]"
              >
                {heading}
              </h2>

              {/* 3. Fecha de edición en una línea sobria */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 pt-1">
                <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-gold-400/40 font-sans text-xs uppercase tracking-[0.16em] font-bold text-gold-300">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{editionLabel}</span>
                </span>
                <span className="font-body text-sm sm:text-base text-gold-100/95 font-light">
                  {datesLine}
                </span>
              </div>

              {/* 4. CTA directo a /iniciacion + micro-aclaración */}
              <div className="pt-2 flex flex-col items-start gap-3 w-full sm:w-auto">
                <Link
                  href={ctaHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-plum-950 font-sans text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] transition-all duration-300 shadow-xl shadow-black/30 hover:scale-[1.02] active:scale-[0.98] sm:whitespace-nowrap"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
                </Link>

                <p className="font-body text-xs text-gold-200/80 font-light leading-relaxed max-w-[46ch]">
                  {footnote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
