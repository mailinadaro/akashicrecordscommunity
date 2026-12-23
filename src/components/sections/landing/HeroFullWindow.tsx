import React from "react";
import Image, { StaticImageData } from "next/image";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import HeroRevealWrapper from "@/components/animations/HeroRevealWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";

export interface HeroFullWindowProps {
  titleLine1?: string;
  titleLine2?: string;
  titleLogoSrc?: string;
  titleLogoAlt?: string;
  titleLogoWidth?: number;
  titleLogoHeight?: number;
  allowTitleWrap?: boolean;
  subtitlePrimary?: string;
  subtitleSecondary?: string;
  subtitleTertiary?: string;
  datesBadge?: string;
  badgeStyle?: "pill" | "editorial";
  theme?: "dark" | "light";
  ctaLabel?: string;
  ctaHref?: string;
  ctaFootnote?: string;
  backgroundImage?: string | StaticImageData;
  videoSrc?: string;
  videoPoster?: string;
  priority?: boolean;
}

export default function HeroFullWindow({
  titleLine1 = "Iniciación Akáshica",
  titleLine2 = "El Camino de Regreso a tu Alma",
  titleLogoSrc,
  titleLogoAlt,
  titleLogoWidth = 568,
  titleLogoHeight = 274,
  allowTitleWrap = false,
  subtitlePrimary = "Aprende a abrir y leer tus propios Registros Akáshicos en una experiencia guiada de 3 semanas.",
  subtitleSecondary = "Un recorrido de aprendizaje, conexión y práctica para descubrir cómo acceder a tus Registros, conectar con tus Maestros y Guías espirituales y animarte a realizar tus primeras lecturas personales.",
  subtitleTertiary,
  datesBadge = `${SCHEDULE_CONFIG.initiation.weekdayPluralCap.toUpperCase()} ${SCHEDULE_CONFIG.initiation.liveDatesLabel}`,
  badgeStyle = "pill",
  theme = "dark",
  ctaLabel = "QUIERO INICIAR MI CAMINO",
  ctaHref = iniciacionConfig.checkout.standaloneUrl,
  ctaFootnote,
  backgroundImage,
  videoSrc = "/hero/HeroVideo.mp4",
  videoPoster,
  priority = true,
}: HeroFullWindowProps) {
  const isInternalLink = ctaHref.startsWith("#") || ctaHref.startsWith("/");
  const hasTitleLogo = Boolean(titleLogoSrc);
  const isLight = theme === "light";

  const BackgroundNode = isLight ? (
    <>
      <div className="absolute inset-0 bg-[#FAF9F7]" />
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt={`${titleLine1} — ${titleLine2}`}
          fill
          sizes="100vw"
          priority={priority}
          className="object-cover object-[76%_center] sm:object-[72%_center] lg:object-right opacity-100"
        />
      )}

      {/* Velos translúcidos suaves: protegen la lectura a la izquierda y dejan brillar los destellos mágicos alrededor del personaje */}
      <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#FAF9F7]/86 via-[#FAF9F7]/70 to-[#FAF9F7]/84 pointer-events-none" />
      <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#FAF9F7]/90 via-[#FAF9F7]/42 via-38% to-transparent pointer-events-none" />
      <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#FAF9F7]/38 via-transparent to-[#FAF9F7]/18 pointer-events-none" />
    </>
  ) : (
    <>
      {videoSrc ? (
        <video
          src={videoSrc}
          poster={videoPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : backgroundImage ? (
        <Image
          src={backgroundImage}
          alt={`${titleLine1} — ${titleLine2}`}
          fill
          sizes="100vw"
          priority={priority}
          className="object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-radial-[at_50%_40%] from-plum-900/60 via-plum-900 to-plum-900" />
      )}

      {/* Capa 1: Scrim plum que atenúa el destello y garantiza lectura clara del texto */}
      <div className="absolute inset-0 bg-plum-950/50 pointer-events-none" />

      {/* Capa 2: Gradiente vertical cinematográfico para fundir la base y elevar contraste del texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-plum-950/60 pointer-events-none" />

      {/* Capa 3: Viñeta perimetral suave para focalizar el ojo en el centro */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-plum-950/20 via-plum-950/25 to-plum-950/70 pointer-events-none" />
    </>
  );

  const ContentNode = (
    <div
      className={`flex flex-col justify-center px-1 sm:px-4 ${
        isLight
          ? "py-4 sm:py-6 items-center text-center lg:items-start lg:text-left max-w-2xl lg:max-w-[40rem] xl:max-w-[43rem] mx-auto lg:mx-0 lg:pl-4"
          : "py-8 items-center text-center max-w-4xl mx-auto"
      }`}
    >
      {/* 1. Badge / Encabezado de Fechas y Formato */}
      {datesBadge && (
        <div
          className={`hero-content-item max-w-full ${
            isLight ? "mb-3 sm:mb-4" : "mb-4 sm:mb-5"
          }`}
        >
          {badgeStyle === "editorial" ? (
            <div className="inline-flex items-center justify-center lg:justify-start gap-3 sm:gap-4 max-w-full">
              <span
                aria-hidden="true"
                className={`hidden sm:block w-8 h-px shrink-0 ${
                  isLight ? "bg-gold-700/65" : "bg-white/55"
                }`}
              />
              <span
                className={`font-display italic text-base sm:text-lg md:text-xl tracking-[0.03em] ${
                  isLight
                    ? "text-gold-700 font-medium"
                    : "text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] text-center"
                }`}
              >
                {datesBadge}
              </span>
              <span
                aria-hidden="true"
                className={`hidden sm:block w-8 h-px shrink-0 ${
                  isLight ? "bg-gold-700/65 lg:hidden" : "bg-white/55"
                }`}
              />
            </div>
          ) : (
            <span
              className={`inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-full px-3.5 sm:px-4 py-1.5 rounded-full type-label tracking-[0.12em] sm:tracking-[0.18em] backdrop-blur-md shadow-md ${
                isLight
                  ? "bg-white/85 border border-gold-700/30 text-gold-700"
                  : "bg-plum-950/50 border border-white/30 text-white/95"
              }`}
            >
              <span className="text-center">{datesBadge}</span>
            </span>
          )}
        </div>
      )}

      {/* 2. Título Principal (con logo tipográfico opcional o 2 líneas de texto) */}
      <h1
        className={`hero-content-item flex flex-col max-w-full ${
          isLight ? "items-center lg:items-start" : "items-center"
        } ${
          hasTitleLogo
            ? isLight
              ? "gap-3 sm:gap-4 mb-3.5 sm:mb-4"
              : "gap-3.5 sm:gap-5 mb-4 sm:mb-5"
            : "gap-1.5 sm:gap-2.5 mb-4 sm:mb-6"
        }`}
      >
        {titleLogoSrc ? (
          <>
            <span className="sr-only">{titleLogoAlt ?? titleLine1}</span>
            <Image
              src={titleLogoSrc}
              alt={titleLogoAlt ?? titleLine1}
              width={titleLogoWidth}
              height={titleLogoHeight}
              priority={priority}
              sizes="(max-width: 640px) 220px, (max-width: 1024px) 290px, 325px"
              className={`h-auto select-none ${
                isLight
                  ? "w-[210px] sm:w-[270px] lg:w-[295px] xl:w-[320px]"
                  : "w-[220px] sm:w-[290px] md:w-[330px] lg:w-[365px] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
              }`}
            />
          </>
        ) : (
          <span
            className={`font-sans text-xs sm:text-sm uppercase tracking-[0.22em] sm:tracking-[0.28em] font-semibold ${
              isLight
                ? "text-gold-700"
                : "text-gold-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            }`}
          >
            {titleLine1}
          </span>
        )}
        <span
          className={
            hasTitleLogo
              ? `font-display italic font-normal leading-[1.18] pb-0.5 [text-wrap:balance] ${
                  isLight
                    ? "text-2xl sm:text-[1.8rem] lg:text-[2.1rem] xl:text-[2.25rem] max-w-[34ch] text-plum-950 text-center lg:text-left"
                    : "text-2xl sm:text-3xl md:text-[2.15rem] lg:text-[2.45rem] max-w-2xl text-white/95 text-center drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]"
                }`
              : `${
                  allowTitleWrap
                    ? "whitespace-normal max-w-4xl type-hero"
                    : "whitespace-normal sm:whitespace-nowrap max-w-full type-hero"
                } [text-wrap:balance] ${
                  isLight
                    ? "text-plum-950 text-center lg:text-left"
                    : "text-white text-center drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]"
                }`
          }
        >
          {titleLine2}
        </span>
      </h1>

      {/* 3. Subtítulos y Copys Descriptivos */}
      <div
        className={`hero-content-item flex flex-col gap-2.5 ${
          isLight ? "mx-auto lg:mx-0" : "mx-auto"
        } ${
          hasTitleLogo
            ? isLight
              ? "max-w-[58ch] xl:max-w-[60ch] mb-5 sm:mb-6"
              : "max-w-[48ch] mb-6 sm:mb-7"
            : "max-w-[54ch] mb-6 sm:mb-7"
        }`}
      >
        {subtitlePrimary && (
          <p
            className={
              isLight
                ? "font-body text-sm sm:text-[15.5px] md:text-base font-normal leading-relaxed text-plum-950/85 [text-wrap:pretty]"
                : hasTitleLogo
                  ? "font-body text-sm sm:text-[15px] md:text-base font-normal leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                  : "type-lead font-medium text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            }
          >
            <RichText
              text={subtitlePrimary}
              strongClassName={`font-semibold ${isLight ? "text-plum-950" : "text-white"}`}
            />
          </p>
        )}
        {subtitleSecondary && (
          <p
            className={
              isLight
                ? "type-body text-plum-950/80"
                : "type-body text-[#F5EFE6] [text-shadow:0_2px_3px_rgba(0,0,0,1),0_6px_18px_rgba(0,0,0,0.95)]"
            }
          >
            <RichText
              text={subtitleSecondary}
              strongClassName={`font-semibold ${isLight ? "text-plum-950" : "text-white"}`}
            />
          </p>
        )}
        {subtitleTertiary && (
          <p
            className={
              isLight
                ? "type-body text-plum-950/80"
                : "type-body text-[#F5EFE6] [text-shadow:0_2px_3px_rgba(0,0,0,1),0_6px_18px_rgba(0,0,0,0.95)]"
            }
          >
            <RichText
              text={subtitleTertiary}
              strongClassName={`font-semibold ${isLight ? "text-plum-950" : "text-white"}`}
            />
          </p>
        )}
      </div>

      {/* 4. Botón CTA */}
      <div
        className={`hero-content-item flex flex-col gap-3.5 w-full sm:w-auto max-w-full ${
          isLight ? "items-center lg:items-start" : "items-center"
        }`}
      >
        <a
          href={ctaHref}
          target={isInternalLink ? undefined : "_blank"}
          rel={isInternalLink ? undefined : "noopener noreferrer"}
          className={`w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2.5 px-6 sm:px-9 py-4 rounded-full bg-surface-action-gold hover:bg-surface-action-gold-hover text-text-on-gold font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-center hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer ${
            isLight
              ? "shadow-lg shadow-gold-700/25 border border-gold-700"
              : "shadow-xl shadow-black/40 border border-white/20"
          }`}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
        </a>

        {ctaFootnote && (
          <p
            className={`font-display italic text-sm sm:text-base md:text-lg max-w-xl leading-snug ${
              isLight
                ? "text-plum-600"
                : "text-[#F5EFE6] [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]"
            }`}
          >
            {ctaFootnote}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <HeroFullWindowWrapper
      backgroundNode={BackgroundNode}
      contentNode={ContentNode}
      theme={theme}
    />
  );
}

function HeroFullWindowWrapper({
  backgroundNode,
  contentNode,
  theme,
}: {
  backgroundNode: React.ReactNode;
  contentNode: React.ReactNode;
  theme?: "dark" | "light";
}) {
  return (
    <HeroRevealWrapper
      backgroundNode={backgroundNode}
      contentNode={contentNode}
      theme={theme}
    />
  );
}
