import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Mail,
} from "lucide-react";
import { workbookLeadMagnetConfig } from "@/config/pages/workbook-lead-magnet.config";
import { siteConfig } from "@/config/site.config";
import SupportFooter from "@/components/sections/thank-you/common/SupportFooter";
import InitiationBridgeCard from "@/components/sections/thank-you/common/InitiationBridgeCard";
import WorkbookMockupStack from "@/components/sections/lead-magnet/WorkbookMockupStack";

export interface WorkbookThankYouProps {
  readonly subscriberName?: string;
  readonly subscriberEmail?: string;
}

const PILLAR_SURFACES = [
  "bg-surface-page border-border-default",
  "bg-surface-tertiary/80 border-gold-400/30",
  "bg-surface-lavender/75 border-plum-600/20",
] as const;

function sanitizeDisplayName(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (!trimmed) return undefined;
  return trimmed.slice(0, 48);
}

function sanitizeDisplayEmail(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || !trimmed.includes("@")) return undefined;
  return trimmed.slice(0, 120);
}

export default function WorkbookThankYou({
  subscriberName,
  subscriberEmail,
}: WorkbookThankYouProps) {
  const { currentEdition, thankYou } = workbookLeadMagnetConfig;
  const { confirmation, membershipBridge, initiationBridge, support } = thankYou;
  const [bienvenidaPage, , ejercicioUnoPage] = currentEdition.previewPages;

  const cleanName = sanitizeDisplayName(subscriberName);
  const cleanEmail = sanitizeDisplayEmail(subscriberEmail);

  const heroTitle = cleanName
    ? `${confirmation.personalizedTitlePrefix} ${cleanName}`
    : confirmation.fallbackTitle;

  const heroSubtitle = currentEdition.isPdfReady
    ? confirmation.subtitleWhenReady
    : confirmation.subtitleWhenEmailOnly;

  return (
    <div className="relative w-full min-h-[100dvh] bg-surface-secondary text-plum-950 overflow-x-clip">
      {/* Veladura ambiental cálida de pergamino */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(206,139,52,0.10)_0%,rgba(244,241,248,0.42)_48%,rgba(250,249,247,0)_100%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-8 lg:pt-10 pb-12 sm:pb-16">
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

        {/* SECCIÓN 1: Confirmación personalizada + Tarjeta del Workbook */}
        <section
          aria-labelledby="workbook-thank-you-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="cal-hero-item inline-flex items-center gap-2 type-label text-gold-700 mb-3">
              <CheckCircle2
                className="w-4 h-4 text-gold-700 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>{confirmation.eyebrow}</span>
            </p>

            <h1
              id="workbook-thank-you-heading"
              className="cal-hero-item font-display italic font-normal text-4xl sm:text-5xl lg:text-[3.3rem] leading-[1.12] tracking-[-0.02em] text-plum-950 pb-1.5 mb-4"
            >
              {heroTitle}
            </h1>

            <p className="cal-hero-item font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[54ch] mb-7">
              {heroSubtitle}
            </p>

            {/* Aviso de bandeja de entrada */}
            <div className="cal-hero-item w-full max-w-xl rounded-2xl border border-border-default bg-surface-page p-5 sm:p-6 shadow-[0_12px_32px_rgba(51,30,69,0.05)]">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail
                    className="w-4 h-4 text-gold-700"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <div className="space-y-2 text-left">
                  {cleanEmail && (
                    <p className="font-body text-xs sm:text-sm text-plum-950 leading-relaxed">
                      {confirmation.inboxNotePrefix}{" "}
                      <strong className="font-semibold [overflow-wrap:anywhere]">
                        {cleanEmail}
                      </strong>
                      .
                    </p>
                  )}
                  <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed">
                    {confirmation.inboxReminder}
                  </p>
                  <p className="pt-2 border-t border-border-default/70 font-body text-xs text-plum-600">
                    Remitente oficial:{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-gold-700 hover:text-plum-950 underline underline-offset-4 decoration-gold-400/50 transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta del Workbook con mockup real de portada y primeras páginas */}
          <div className="cal-hero-item lg:col-span-5">
            <div className="rounded-2xl border border-gold-400/40 bg-surface-page overflow-hidden shadow-[0_22px_56px_rgba(51,30,69,0.09)] flex flex-col">
              <div className="w-full border-b border-border-default/70 bg-gradient-to-b from-surface-tertiary/85 via-surface-tertiary/45 to-surface-page px-5 pt-6 pb-5">
                <WorkbookMockupStack
                  coverSrc={currentEdition.previewCoverSrc}
                  coverAlt={currentEdition.previewCoverAlt}
                  coverWidth={currentEdition.previewCoverWidth}
                  coverHeight={currentEdition.previewCoverHeight}
                  leftPeekPage={bienvenidaPage}
                  rightPeekPage={ejercicioUnoPage}
                  variant="compact"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col items-center text-center">
                <h2 className="font-display italic font-normal text-2xl sm:text-[1.7rem] leading-[1.18] text-plum-950 pb-1 mb-1.5">
                  {confirmation.emailDeliveryTitle}
                </h2>

                <p className="inline-flex items-center justify-center gap-1.5 font-body text-xs text-plum-600 mb-1">
                  <FileText
                    className="w-3.5 h-3.5 text-gold-700 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{currentEdition.fileFormatSummary}</span>
                </p>

                <p className="font-body text-[11px] text-plum-600/80 mb-5 break-all">
                  {currentEdition.downloadFileName}
                </p>

                {currentEdition.isPdfReady ? (
                  <>
                    <a
                      href={currentEdition.filePath}
                      download={currentEdition.downloadFileName}
                      className="w-full h-12 sm:h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover px-6 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.11em] text-text-on-gold shadow-[0_10px_24px_rgba(148,101,51,0.22)] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
                    >
                      <Download
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{confirmation.downloadButtonLabel}</span>
                    </a>

                    <p className="mt-3.5 font-body text-xs text-plum-600 leading-relaxed max-w-[34ch]">
                      {confirmation.directAccessNote}
                    </p>
                  </>
                ) : (
                  <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed max-w-[36ch]">
                    {confirmation.emailDeliveryNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: Paso siguiente evergreen hacia Alma Presente */}
        <section
          aria-labelledby="workbook-alma-presente-heading"
          className="cal-reveal mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border-default"
        >
          <div className="max-w-3xl flex flex-col items-start text-left">
            <Image
              src={membershipBridge.logoSrc}
              alt={membershipBridge.logoAlt}
              width={membershipBridge.logoWidth}
              height={membershipBridge.logoHeight}
              sizes="170px"
              className="h-12 sm:h-14 w-auto object-contain mb-5"
            />

            <h2
              id="workbook-alma-presente-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] tracking-[-0.02em] text-plum-950 pb-1 mb-3.5"
            >
              {membershipBridge.heading}
            </h2>

            <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[60ch]">
              {membershipBridge.intro}
            </p>
          </div>

          <div className="cal-grid mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
            {membershipBridge.pillars.map((pillar, index) => (
              <article
                key={pillar.id}
                className={`cal-card rounded-2xl border overflow-hidden flex flex-col ${PILLAR_SURFACES[index % PILLAR_SURFACES.length]}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-tertiary">
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    style={
                      pillar.imagePosition
                        ? { objectPosition: pillar.imagePosition }
                        : undefined
                    }
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2.5 flex-1">
                  <h3 className="font-display italic font-normal text-2xl leading-[1.2] text-plum-950 pb-1">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-sm font-light text-plum-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-9 flex items-center justify-start">
            <Link
              href={membershipBridge.ctaHref}
              className="group inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] rounded-xl bg-plum-950 hover:bg-[#46295e] px-7 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.11em] text-white shadow-[0_10px_24px_rgba(51,30,69,0.18)] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
            >
              <span>{membershipBridge.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Puente secundario hacia Iniciación Akáshica en Vivo */}
          <InitiationBridgeCard config={initiationBridge} />
        </section>

        {/* SECCIÓN 3: Pie de soporte sin copyright duplicado */}
        <SupportFooter
          title={support.title}
          subtitle={support.subtitle}
          showCopyright={false}
          className="mt-16"
        />
      </div>
    </div>
  );
}
