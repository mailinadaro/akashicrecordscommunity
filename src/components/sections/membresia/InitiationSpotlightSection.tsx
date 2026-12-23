import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Gift } from "lucide-react";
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
      className="relative w-full bg-plum-950 text-[#F5EFE6] min-h-[100dvh] lg:min-h-[680px] flex items-center overflow-hidden"
    >
      {/* Fotografía full-bleed de Tamara (encuadrada a la izquierda en desktop) */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-[24%_center] lg:object-left"
      />

      {/* Velos direccionales + halo cálido sutil para legibilidad impecable */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 bg-gradient-to-t from-plum-950/96 via-plum-950/78 to-plum-950/45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 bg-gradient-to-l from-plum-950/96 via-plum-950/86 to-plum-950/20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-plum-950/45 via-transparent to-plum-950/65 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gold-700/20 blur-3xl pointer-events-none"
      />

      <MembershipRevealWrapper className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Bloque editorial minimalista sobre la mitad derecha en desktop */}
            <div
              data-membership-reveal
              className="lg:col-start-6 lg:col-span-7 flex flex-col items-start gap-5 sm:gap-6 max-w-2xl"
            >
              {/* 1. Destacado llamativo de Regalo / Bonus en Bronce Cálido + Blanco */}
              <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-surface-action-gold text-text-on-gold border border-white/30 font-sans text-xs sm:text-[13px] uppercase tracking-[0.14em] font-bold shadow-xl shadow-black/35">
                <Gift className="w-4 h-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
                <span>{bonusBadge}</span>
              </span>

              {/* 2. Pregunta titular minimalista */}
              <h2
                id="initiation-spotlight-heading"
                className="font-display italic text-3xl sm:text-4xl lg:text-[3.1rem] text-white font-normal leading-[1.14] pb-1 [text-wrap:balance] drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)]"
              >
                {heading}
              </h2>

              {/* 3. Fecha de edición en alto contraste blanco/marfil */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pt-1">
                <span className="inline-flex w-fit items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-sm border border-white/35 font-sans text-xs uppercase tracking-[0.16em] font-bold text-white">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{editionLabel}</span>
                </span>
                <span className="font-body text-sm sm:text-base text-[#F5EFE6] font-normal">
                  {datesLine}
                </span>
              </div>

              {/* 4. CTA directo a /iniciacion en Bronce Cálido + Blanco + micro-aclaración legible */}
              <div className="pt-2 flex flex-col items-start gap-3.5 w-full sm:w-auto">
                <Link
                  href={ctaHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-surface-action-gold hover:bg-surface-action-gold-hover text-text-on-gold border border-white/25 font-sans text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] transition-all duration-300 shadow-xl shadow-black/35 hover:scale-[1.02] active:scale-[0.98] sm:whitespace-nowrap"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
                </Link>

                <p className="font-body text-xs sm:text-sm text-[#F5EFE6]/95 font-normal leading-relaxed max-w-[48ch]">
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
