import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { workbookLeadMagnetConfig } from "@/config/pages/workbook-lead-magnet.config";
import KitWorkbookForm from "@/components/forms/KitWorkbookForm";
import WorkbookMockupStack from "@/components/sections/lead-magnet/WorkbookMockupStack";

const PHASE_SURFACES = [
  "bg-surface-page border-border-default",
  "bg-surface-tertiary/80 border-gold-400/30",
  "bg-surface-lavender/75 border-plum-600/20",
] as const;

export default function WorkbookLandingSection() {
  const {
    currentEdition,
    hero,
    insidePreview,
    journeyPhases,
    practiceGuide,
    closingCta,
    kit,
  } = workbookLeadMagnetConfig;
  const [bienvenidaPage, , ejercicioUnoPage] = currentEdition.previewPages;

  return (
    <div className="relative w-full min-h-[100dvh] bg-surface-secondary text-plum-950 overflow-x-clip">
      {/* Veladura ambiental cálida de pergamino */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_80%_55%_at_75%_0%,rgba(206,139,52,0.10)_0%,rgba(244,241,248,0.45)_48%,rgba(250,249,247,0)_100%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-8 lg:pt-10 pb-20 sm:pb-24">
        {/* Cabecera mínima de marca */}
        <header className="cal-hero-item mb-8 sm:mb-10 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Ir al inicio de Akashic Records Community"
            className="inline-block transition-opacity duration-200 hover:opacity-80"
          >
            <Image
              src="/logos/logo2.png"
              alt="Akashic Records Community"
              width={1082}
              height={163}
              priority
              sizes="(max-width: 640px) 185px, 230px"
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </Link>
        </header>

        {/* SECCIÓN 1: Hero Asimétrico Split con formulario sobre el pliegue y fotografía editorial */}
        <section
          id="descargar"
          aria-labelledby="workbook-hero-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <p className="cal-hero-item type-label text-gold-700 mb-3">
              {currentEdition.editionBadge}
            </p>

            <h1
              id="workbook-hero-heading"
              className="cal-hero-item font-display italic font-normal text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.1] tracking-[-0.02em] text-plum-950 pb-1.5 mb-3.5"
            >
              {hero.title}
            </h1>

            <p className="cal-hero-item font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[48ch] mb-6">
              {hero.subtitle}
            </p>

            <div className="cal-hero-item w-full rounded-2xl border border-border-default bg-surface-page p-5 sm:p-6 shadow-[0_18px_48px_rgba(51,30,69,0.07)]">
              <KitWorkbookForm
                origenCaptacion={kit.origenCaptacion}
                redirectTo={workbookLeadMagnetConfig.thankYouPath}
              />
            </div>
          </div>

          {/* Mockup editorial en abanico con la carátula y primeras páginas reales del PDF */}
          <div className="cal-hero-item lg:col-span-6 flex items-center justify-center lg:justify-end">
            <WorkbookMockupStack
              coverSrc={currentEdition.previewCoverSrc}
              coverAlt={currentEdition.previewCoverAlt}
              coverWidth={currentEdition.previewCoverWidth}
              coverHeight={currentEdition.previewCoverHeight}
              leftPeekPage={bienvenidaPage}
              rightPeekPage={ejercicioUnoPage}
              variant="hero"
              showFloralEngraving
            />
          </div>
        </section>

        {/* SECCIÓN 2: Recorrido en 3 momentos (11 ejercicios agrupados en etapas escaneables) */}
        <section
          aria-labelledby="workbook-phases-heading"
          className="mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border-default"
        >
          <div className="cal-reveal max-w-2xl text-left">
            <h2
              id="workbook-phases-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] tracking-[-0.02em] text-plum-950 pb-1 mb-3"
            >
              {journeyPhases.heading}
            </h2>
            <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[58ch]">
              {journeyPhases.intro}
            </p>
          </div>

          <div className="cal-grid mt-10 flex flex-col gap-5">
            {journeyPhases.phases.map((phase, index) => (
              <article
                key={phase.id}
                className={`cal-card rounded-2xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center ${PHASE_SURFACES[index % PHASE_SURFACES.length]}`}
              >
                <div className="lg:col-span-5 flex items-start gap-4 text-left">
                  <div className="w-16 h-16 shrink-0 flex items-center justify-center">
                    <Image
                      src={phase.engravingSrc}
                      alt={phase.engravingAlt}
                      width={1080}
                      height={1080}
                      sizes="64px"
                      className="w-16 h-16 object-contain mix-blend-multiply opacity-85"
                    />
                  </div>
                  <div>
                    <h3 className="font-display italic font-normal text-2xl sm:text-[1.7rem] leading-[1.16] text-plum-950 pb-1 mb-1.5">
                      {phase.title}
                    </h3>
                    <p className="font-body text-sm font-light text-plum-600 leading-relaxed">
                      {phase.summary}
                    </p>
                  </div>
                </div>

                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:border-l lg:border-border-default/80 lg:pl-8">
                  {phase.exercises.map((exercise) => (
                    <li
                      key={exercise}
                      className="flex items-start gap-2.5 font-body text-sm text-plum-950/90 leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-gold-700 shrink-0 mt-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{exercise}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* SECCIÓN 3: Muestra editorial de las primeras páginas originales del PDF */}
        <section
          aria-labelledby="workbook-inside-preview-heading"
          className="mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border-default"
        >
          <div className="cal-reveal max-w-2xl text-left">
            <h2
              id="workbook-inside-preview-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] tracking-[-0.02em] text-plum-950 pb-1 mb-3"
            >
              {insidePreview.heading}
            </h2>
            <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[58ch]">
              {insidePreview.intro}
            </p>
          </div>

          <div className="cal-grid mt-10 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {insidePreview.pages.map((page, index) => {
              const tiltClass =
                index === 0
                  ? "md:-rotate-[1.25deg] md:hover:rotate-0"
                  : index === 1
                    ? "md:translate-y-2 md:hover:translate-y-0"
                    : "md:rotate-[1.25deg] md:hover:rotate-0";

              return (
                <figure
                  key={page.id}
                  className="cal-card flex flex-col items-start text-left"
                >
                  <div className="w-full rounded-2xl border border-border-default/80 bg-surface-tertiary/60 p-4 sm:p-5">
                    <div
                      className={`overflow-hidden rounded-xl border border-gold-400/40 bg-surface-page shadow-[0_18px_42px_rgba(51,30,69,0.14)] transition-transform duration-300 ${tiltClass}`}
                    >
                      <Image
                        src={page.src}
                        alt={page.alt}
                        width={page.width}
                        height={page.height}
                        sizes="(max-width: 768px) 92vw, (max-width: 1024px) 30vw, 320px"
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-4 px-1">
                    <p className="font-body text-xs font-medium text-gold-700 mb-1">
                      {page.pageNumber}
                    </p>
                    <h3 className="font-display italic font-normal text-2xl leading-[1.2] text-plum-950 pb-1">
                      {page.title}
                    </h3>
                    <p className="font-body text-sm font-light text-plum-600 leading-relaxed">
                      {page.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN 4: Cómo habitar este cuaderno (cita de Tamara + 4 claves de práctica) */}
        <section
          aria-labelledby="workbook-practice-heading"
          className="cal-reveal mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border-default grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <div className="relative w-52 sm:w-60 aspect-[4/5] overflow-hidden rounded-2xl border border-border-default bg-surface-tertiary/85 mb-6">
              <Image
                src={practiceGuide.portraitSrc}
                alt={practiceGuide.portraitAlt}
                fill
                sizes="(max-width: 768px) 220px, 240px"
                className="object-cover object-top"
              />
            </div>

            <blockquote className="font-display italic font-normal text-2xl sm:text-[1.65rem] leading-[1.24] text-plum-950 border-l-2 border-gold-500 pl-4 mb-4 pb-1">
              “{practiceGuide.quote}”
            </blockquote>

            <p className="font-body text-xs sm:text-sm font-medium text-gold-700">
              {practiceGuide.authorName}, {practiceGuide.authorRole}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h2
              id="workbook-practice-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl leading-[1.15] tracking-[-0.02em] text-plum-950 pb-1 mb-6"
            >
              {practiceGuide.heading}
            </h2>

            <div className="w-full divide-y divide-border-default/80 border-t border-b border-border-default/80">
              {practiceGuide.tips.map((tip) => (
                <div key={tip.id} className="py-5 sm:py-6">
                  <h3 className="font-display italic font-normal text-2xl leading-[1.2] text-plum-950 pb-1 mb-1.5">
                    {tip.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[56ch]">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 4: Cierre editorial con CTA único hacia el formulario */}
        <section
          aria-labelledby="workbook-closing-heading"
          className="cal-reveal mt-20 sm:mt-24"
        >
          <div className="rounded-2xl border border-gold-400/35 bg-surface-tertiary/80 px-6 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl text-left">
              <h2
                id="workbook-closing-heading"
                className="font-display italic font-normal text-3xl sm:text-4xl leading-[1.15] tracking-[-0.02em] text-plum-950 pb-1 mb-2.5"
              >
                {closingCta.heading}
              </h2>
              <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed">
                {closingCta.body}
              </p>
            </div>

            <a
              href={closingCta.ctaHref}
              className="shrink-0 group inline-flex items-center justify-center gap-2 h-12 sm:h-[52px] rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover px-7 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.11em] text-text-on-gold shadow-[0_10px_24px_rgba(148,101,51,0.20)] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
            >
              <span>{closingCta.ctaLabel}</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
