import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { calendarioLeadMagnetConfig } from "@/config/pages/calendario-lead-magnet.config";
import KitCalendarioForm from "@/components/forms/KitCalendarioForm";

const HIGHLIGHT_SURFACES = [
  "bg-surface-page border-border-default",
  "bg-surface-tertiary/80 border-gold-400/30",
  "bg-surface-lavender/75 border-plum-600/20",
] as const;

export default function CalendarioLandingSection() {
  const { currentEdition, hero, highlights, authorNote, closingCta, kit } =
    calendarioLeadMagnetConfig;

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

        {/* SECCIÓN 1: Hero Asimétrico Split con formulario sobre el pliegue y collage real del PDF */}
        <section
          id="descargar"
          aria-labelledby="calendario-hero-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <p className="cal-hero-item type-label text-gold-700 mb-3">
              {currentEdition.editionBadge}
            </p>

            <h1
              id="calendario-hero-heading"
              className="cal-hero-item font-display italic font-normal text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.1] tracking-[-0.02em] text-plum-950 pb-1.5 mb-3.5"
            >
              {hero.title}
            </h1>

            <p className="cal-hero-item font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[48ch] mb-6">
              {hero.subtitle}
            </p>

            <div className="cal-hero-item w-full rounded-2xl border border-border-default bg-surface-page p-5 sm:p-6 shadow-[0_18px_48px_rgba(51,30,69,0.07)]">
              <KitCalendarioForm
                origenCaptacion={kit.origenCaptacion}
                redirectTo={calendarioLeadMagnetConfig.thankYouPath}
              />
            </div>
          </div>

          {/* Collage editorial con páginas reales del PDF vigente */}
          <div className="cal-hero-item lg:col-span-6 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[480px] pt-2 pb-6 sm:pb-8">
              {/* Grabado antiguo sutil detrás del pliego */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-10 -right-8 w-44 h-44 opacity-[0.14] mix-blend-multiply select-none"
              >
                <Image
                  src="/grabados antiguos/vector astrolabio.png"
                  alt=""
                  width={1080}
                  height={1080}
                  sizes="176px"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Página interior (Mapa del cielo) asomando detrás */}
              <div className="relative ml-auto w-[68%] sm:w-[66%] translate-y-6 sm:translate-y-8 rotate-[3.5deg] overflow-hidden rounded-2xl border border-border-default bg-surface-page shadow-[0_20px_50px_rgba(51,30,69,0.12)]">
                <Image
                  src={currentEdition.previewInsideSrc}
                  alt={currentEdition.previewInsideAlt}
                  width={899}
                  height={1273}
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 320px"
                  className="w-full h-auto block"
                />
              </div>

              {/* Portada real del PDF en primer plano */}
              <div className="absolute top-0 left-0 w-[68%] sm:w-[66%] -rotate-[1.5deg] overflow-hidden rounded-2xl border border-gold-400/45 bg-surface-page shadow-[0_26px_64px_rgba(51,30,69,0.18)]">
                <Image
                  src={currentEdition.previewCoverSrc}
                  alt={currentEdition.previewCoverAlt}
                  width={900}
                  height={1273}
                  priority
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 320px"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: Qué incluye cada edición mensual (3 columnas editoriales con grabados) */}
        <section
          aria-labelledby="calendario-highlights-heading"
          className="mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border-default"
        >
          <div className="cal-reveal max-w-2xl text-left">
            <h2
              id="calendario-highlights-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] tracking-[-0.02em] text-plum-950 pb-1 mb-3"
            >
              {highlights.heading}
            </h2>
            <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[58ch]">
              {highlights.intro}
            </p>
          </div>

          <div className="cal-grid mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.items.map((item, index) => (
              <article
                key={item.id}
                className={`cal-card rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 ${HIGHLIGHT_SURFACES[index % HIGHLIGHT_SURFACES.length]}`}
              >
                <div className="w-20 h-20 flex items-center justify-start">
                  <Image
                    src={item.engravingSrc}
                    alt={item.engravingAlt}
                    width={1080}
                    height={1080}
                    sizes="80px"
                    className="w-20 h-20 object-contain mix-blend-multiply opacity-85"
                  />
                </div>

                <div>
                  <h3 className="font-display italic font-normal text-2xl sm:text-[1.6rem] leading-[1.18] text-plum-950 pb-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm font-light text-plum-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECCIÓN 3: Firma editorial de Tamara Ciriza (bloque asimétrico sin contenedor caja) */}
        <section
          aria-labelledby="calendario-author-heading"
          className="cal-reveal mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border-default grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative w-56 sm:w-64 md:w-full max-w-[280px] aspect-[4/5] overflow-hidden rounded-2xl border border-border-default bg-surface-tertiary/85">
              <Image
                src={authorNote.portraitSrc}
                alt={authorNote.portraitAlt}
                fill
                sizes="(max-width: 768px) 240px, 280px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col items-start text-left">
            <h2
              id="calendario-author-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl leading-[1.15] tracking-[-0.02em] text-plum-950 pb-1 mb-5"
            >
              {authorNote.heading}
            </h2>

            <blockquote className="font-display italic font-normal text-2xl sm:text-[1.85rem] leading-[1.24] text-plum-950 border-l-2 border-gold-500 pl-5 mb-5 max-w-[34ch] pb-1">
              “{authorNote.quote}”
            </blockquote>

            <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[58ch] mb-4">
              {authorNote.body}
            </p>

            <p className="font-body text-xs sm:text-sm font-medium text-gold-700">
              {authorNote.authorName}, {authorNote.authorRole}
            </p>
          </div>
        </section>

        {/* SECCIÓN 4: Cierre editorial con CTA único hacia el formulario */}
        <section
          aria-labelledby="calendario-closing-heading"
          className="cal-reveal mt-20 sm:mt-24"
        >
          <div className="rounded-2xl border border-gold-400/35 bg-surface-tertiary/80 px-6 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl text-left">
              <h2
                id="calendario-closing-heading"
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
