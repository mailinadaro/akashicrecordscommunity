import React from "react";
import Image from "next/image";
import { CheckCircle2, Mail } from "lucide-react";
import { entreDosCiclosConfig } from "@/config/pages/entre-dos-ciclos.config";
import { siteConfig } from "@/config/site.config";
import ReplayVideoEmbed from "../specific/entre-dos-ciclos/ReplayVideoEmbed";
import ReplayWorkbookCard from "../specific/entre-dos-ciclos/ReplayWorkbookCard";
import ReplayMembershipBridge from "../specific/entre-dos-ciclos/ReplayMembershipBridge";

export interface EntreDosCiclosReplayThankYouProps {
  readonly userName?: string;
  readonly userEmail?: string;
  readonly className?: string;
}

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

export default function EntreDosCiclosReplayThankYou({
  userName,
  userEmail,
  className = "",
}: EntreDosCiclosReplayThankYouProps) {
  const { videoSrc, posterSrc } = entreDosCiclosConfig.heroMedia;
  const { thankYou } = entreDosCiclosConfig.replay;

  const cleanName = sanitizeDisplayName(userName);
  const cleanEmail = sanitizeDisplayEmail(userEmail);

  const heroTitle = cleanName
    ? `${thankYou.personalizedTitlePrefix} ${cleanName}`
    : thankYou.fallbackTitle;

  return (
    <div
      className={`relative overflow-hidden flex flex-col justify-between items-center w-full min-h-[100dvh] px-4 py-5 sm:py-8 lg:px-8 bg-plum-950 text-white ${className}`}
    >
      {/* 1. Fondo Multimedia: Mismo universo ciruela y video cinemático de /entre-dos-ciclos */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={posterSrc}
          className="w-full h-full object-cover object-center transform scale-[1.01]"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        <div className="hidden">
          <Image
            src={posterSrc}
            alt="Entre Dos Ciclos Fondo"
            fill
            sizes="100vw"
            priority
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-plum-950/60 via-plum-950/50 to-plum-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_25%,_rgba(15,3,20,0.8)_100%)]" />
      </div>

      {/* 2. Contenedor Central Frosted Glass */}
      <main className="relative z-10 w-full max-w-4xl mx-auto my-auto">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-gold-400/30 bg-plum-950/80 p-5 sm:p-7 lg:p-9 shadow-2xl shadow-plum-950/95 backdrop-blur-2xl">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[32rem] h-40 bg-gold-500/15 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-7 sm:space-y-8">
            {/* Encabezado de bienvenida */}
            <header className="text-center flex flex-col items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 text-[#FFF0D6] font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                <CheckCircle2
                  className="w-4 h-4 text-gold-300 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{thankYou.kicker}</span>
              </div>

              <h1 className="font-display italic font-normal text-3xl sm:text-4xl lg:text-5xl leading-[1.15] pb-1 text-white max-w-2xl">
                {heroTitle}
              </h1>

              <p className="font-body text-sm sm:text-base text-white/90 leading-relaxed max-w-[60ch]">
                {thankYou.subtitle}
              </p>

              <p className="font-body text-xs sm:text-sm text-[#FFE4BE] font-medium leading-relaxed max-w-[58ch]">
                {thankYou.availabilityNotice}
              </p>

              {cleanEmail && (
                <p className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-gold-400/25 bg-white/[0.05] font-body text-xs sm:text-sm text-white/85">
                  <Mail
                    className="w-3.5 h-3.5 text-gold-300 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{thankYou.emailConfirmationPrefix}</span>
                  <strong className="font-semibold text-[#FFF0D6] [overflow-wrap:anywhere]">
                    {cleanEmail}
                  </strong>
                </p>
              )}
            </header>

            <div className="border-t border-gold-400/20" />

            {/* Video Replay de YouTube */}
            <ReplayVideoEmbed
              embedUrl={thankYou.video.embedUrl}
              title={thankYou.video.title}
              badgeLabel={thankYou.video.badgeLabel}
              helperNote={thankYou.video.helperNote}
            />

            {/* Descarga del Workbook PDF + respaldo en Google Drive */}
            <ReplayWorkbookCard
              title={thankYou.workbook.title}
              formatSummary={thankYou.workbook.formatSummary}
              description={thankYou.workbook.description}
              downloadPath={thankYou.workbook.downloadPath}
              downloadFileName={thankYou.workbook.downloadFileName}
              downloadButtonLabel={thankYou.workbook.downloadButtonLabel}
              driveUrl={thankYou.workbook.driveUrl}
              driveLinkLabel={thankYou.workbook.driveLinkLabel}
            />

            {/* Puente 2027 OTO / Upsell: Membresía Alma Presente + Iniciación Akáshica */}
            <ReplayMembershipBridge bridge={thankYou.membershipBridge} />

            {/* Cierre y soporte */}
            <footer className="pt-4 border-t border-gold-400/20 text-center space-y-1.5">
              <p className="font-display italic text-base sm:text-lg text-[#F7E3C6] font-normal leading-[1.3] pb-0.5">
                {thankYou.closingNote}
              </p>
              <p className="font-body text-xs text-white/80">
                ¿Necesitas ayuda con el video o el Workbook? Escríbenos a{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#F5D7AD] hover:text-gold-100 underline underline-offset-4 decoration-gold-400/50 transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </footer>
          </div>
        </div>
      </main>

      {/* 3. Logotipo de Akashic Records Community */}
      <div className="relative z-10 w-full flex justify-center items-center pt-5 pb-2 shrink-0">
        <Image
          src="/logos/logo1-trimmed.png"
          alt="Akashic Records Community"
          width={361}
          height={57}
          className="h-11 sm:h-12 md:h-14 w-auto object-contain brightness-125 drop-shadow-[0_4px_24px_rgba(206,139,52,0.5)] transition-transform hover:scale-105"
          priority
        />
      </div>
    </div>
  );
}
