import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Check, Sparkles } from "lucide-react";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { INITIATION_SPOTLIGHT } from "@/data/almaPresenteData";

export default function InitiationSpotlightSection() {
  const [featuredCard, journalCard, manualCard] = INITIATION_SPOTLIGHT.cards;

  return (
    <section
      id="iniciacion-experiencia"
      aria-labelledby="initiation-spotlight-heading"
      className="relative w-full bg-plum-950 text-gold-200 py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      {/* Halo atmosférico dorado sutil */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] bg-gold-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <MembershipRevealWrapper>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* 1. TRÍPTICO VISUAL EDITORIAL (6 / 3 / 3 en desktop, 1 col en mobile) */}
          <div
            data-membership-stagger
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 mb-10 lg:mb-12"
          >
            {/* Tarjeta protagonista (6 cols): Iniciación y Recalibración Akáshica */}
            <article
              data-membership-item
              className="md:col-span-2 lg:col-span-6 relative h-[360px] sm:h-[400px] lg:h-[440px] rounded-3xl overflow-hidden border border-gold-400/35 shadow-2xl group"
            >
              <Image
                src={featuredCard.imageSrc}
                alt={featuredCard.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-plum-950/95 via-plum-950/45 to-plum-950/25 pointer-events-none"
                aria-hidden="true"
              />

              {/* Badge superior */}
              {featuredCard.badge && (
                <div className="absolute top-5 left-5 sm:top-6 sm:left-6 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500 text-plum-950 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-bold shadow-md">
                    <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{featuredCard.badge}</span>
                  </span>
                </div>
              )}

              {/* Titular sobre el scrim inferior */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10 flex flex-col gap-2">
                {featuredCard.eyebrow && (
                  <span className="type-label text-gold-300">
                    {featuredCard.eyebrow}
                  </span>
                )}
                <h2
                  id="initiation-spotlight-heading"
                  className="type-h2 text-white"
                >
                  {featuredCard.title}
                </h2>
                <p className="type-lead text-gold-200/95 max-w-[44ch]">
                  {featuredCard.subtitle}
                </p>
              </div>
            </article>

            {/* Tarjeta 2 (3 cols): Tu bitácora */}
            <article
              data-membership-item
              className="md:col-span-1 lg:col-span-3 relative h-[300px] sm:h-[340px] lg:h-[440px] rounded-3xl overflow-hidden border border-gold-400/25 shadow-xl group"
            >
              <Image
                src={journalCard.imageSrc}
                alt={journalCard.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-plum-950/95 via-plum-950/30 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-10 flex flex-col gap-1">
                <h3 className="type-h3 text-white">
                  {journalCard.title}
                </h3>
                <p className="type-body text-gold-200/95">
                  {journalCard.subtitle}
                </p>
              </div>
            </article>

            {/* Tarjeta 3 (3 cols): El ABC Akáshico */}
            <article
              data-membership-item
              className="md:col-span-1 lg:col-span-3 relative h-[300px] sm:h-[340px] lg:h-[440px] rounded-3xl overflow-hidden border border-gold-400/25 shadow-xl group"
            >
              <Image
                src={manualCard.imageSrc}
                alt={manualCard.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-plum-950/95 via-plum-950/30 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-10 flex flex-col gap-1">
                <h3 className="type-h3 text-white">
                  {manualCard.title}
                </h3>
                <p className="type-body text-gold-200/95">
                  {manualCard.subtitle}
                </p>
              </div>
            </article>
          </div>

          {/* 2. CONTENIDO COMPACTO EN 2 COLUMNAS (¿Para quién? + 3 encuentros e incluidos) */}
          <div
            data-membership-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8 lg:mb-10"
          >
            {/* Columna izquierda: ¿Para quién es esta experiencia? */}
            <div className="lg:col-span-5 rounded-3xl bg-white/[0.04] border border-gold-400/20 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <h3 className="type-h3 text-white mb-2">
                  {INITIATION_SPOTLIGHT.audienceHeading}
                </h3>
                <p className="type-body text-gold-200/90 max-w-[46ch]">
                  {INITIATION_SPOTLIGHT.audienceIntro}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-gold-400/15">
                {INITIATION_SPOTLIGHT.audiencePaths.map((path, idx) => (
                  <div
                    key={path.id}
                    className={idx > 0 ? "pt-4 border-t border-gold-400/15" : ""}
                  >
                    <h4 className="type-label text-gold-300 mb-1.5">
                      {path.title}
                    </h4>
                    <p className="type-body text-plum-200 max-w-[46ch]">
                      <RichText
                        text={path.description}
                        strongClassName="font-semibold text-white"
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Columna derecha: Tres encuentros + qué incluye */}
            <div className="lg:col-span-7 rounded-3xl bg-white/[0.04] border border-gold-400/20 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <h3 className="type-h3 text-white mb-3">
                  {INITIATION_SPOTLIGHT.scheduleHeading}
                </h3>

                <div className="inline-flex flex-wrap items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/35 text-gold-200 font-sans text-xs font-semibold mb-3">
                  <Calendar
                    className="w-3.5 h-3.5 text-gold-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{INITIATION_SPOTLIGHT.datesLabel}</span>
                </div>

                <p className="type-body text-plum-200 max-w-[54ch]">
                  {INITIATION_SPOTLIGHT.scheduleSubtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-gold-400/15">
                <p className="type-label text-gold-300 mb-3">
                  {INITIATION_SPOTLIGHT.includesHeading}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {INITIATION_SPOTLIGHT.includesItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 type-body text-gold-200/95"
                    >
                      <span className="w-4 h-4 rounded-full bg-gold-500 text-plum-950 flex items-center justify-center shrink-0 mt-1">
                        <Check
                          className="w-2.5 h-2.5 stroke-[2.75]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-4 border-t border-gold-400/15 type-body text-white font-medium max-w-[56ch]">
                {INITIATION_SPOTLIGHT.annualHighlight}
              </p>
            </div>
          </div>

          {/* 3. PUENTE COMERCIAL HACIA /iniciacion + ACLARACIÓN TRANSPARENTE */}
          <div
            data-membership-reveal
            className="rounded-3xl bg-gold-500/10 border border-gold-400/35 p-6 sm:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-5 border-b border-gold-400/20">
              <div className="max-w-[58ch]">
                <h3 className="type-h3 text-white mb-1.5">
                  {INITIATION_SPOTLIGHT.bridgeHeading}
                </h3>
                <p className="type-body text-gold-200/90">
                  {INITIATION_SPOTLIGHT.bridgeBody}
                </p>
              </div>

              <Link
                href={INITIATION_SPOTLIGHT.ctaHref}
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-plum-950 font-sans text-xs font-bold uppercase tracking-[0.12em] text-center transition-all duration-300 shadow-lg shadow-black/25 hover:scale-[1.02] active:scale-[0.98] lg:whitespace-nowrap"
              >
                <span>{INITIATION_SPOTLIGHT.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.25] shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <p className="pt-4 font-body text-xs sm:text-[13px] text-gold-200/85 font-light leading-relaxed max-w-[60ch]">
              <strong className="font-semibold text-white">
                {INITIATION_SPOTLIGHT.footnoteStrong}
              </strong>{" "}
              {INITIATION_SPOTLIGHT.footnoteBody}
            </p>
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
