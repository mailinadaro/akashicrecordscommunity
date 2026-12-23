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
  const BackgroundNode = (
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

      {/* Capa 1: Scrim plum que atenúa el destello sin apagar los dorados del video */}
      <div className="absolute inset-0 bg-plum-950/40 pointer-events-none" />

      {/* Capa 2: Gradiente vertical cinematográfico para fundir la base y elevar contraste del texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-transparent to-plum-950/55 pointer-events-none" />

      {/* Capa 3: Viñeta perimetral suave para focalizar el ojo en el centro */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-transparent via-plum-950/15 to-plum-950/65 pointer-events-none" />
    </>
  );

  const ContentNode = (
    <div className="flex flex-col items-center justify-center text-center px-1 sm:px-4 max-w-4xl mx-auto py-8">
      {/* 1. Badge de Fechas y Formato */}
      {datesBadge && (
        <div className="hero-content-item mb-4 sm:mb-5 max-w-full">
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-full px-3.5 sm:px-4 py-1.5 rounded-full bg-plum-950/40 border border-gold-400/40 text-gold-300 type-label tracking-[0.12em] sm:tracking-[0.18em] backdrop-blur-md shadow-md">
            <span className="text-center">{datesBadge}</span>
          </span>
        </div>
      )}

      {/* 2. Título Principal (con logo tipográfico opcional o 2 líneas de texto) */}
      <h1
        className={`hero-content-item flex flex-col items-center max-w-full ${
          hasTitleLogo
            ? "gap-3.5 sm:gap-5 mb-4 sm:mb-5"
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
              sizes="(max-width: 640px) 230px, (max-width: 1024px) 320px, 370px"
              className="w-[220px] sm:w-[290px] md:w-[330px] lg:w-[365px] h-auto select-none drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
            />
          </>
        ) : (
          <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.22em] sm:tracking-[0.28em] text-gold-300 font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            {titleLine1}
          </span>
        )}
        <span
          className={
            hasTitleLogo
              ? "font-display italic font-normal text-2xl sm:text-3xl md:text-[2.15rem] lg:text-[2.45rem] leading-[1.2] pb-0.5 max-w-2xl text-center [text-wrap:balance] text-white/95 drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]"
              : `${
                  allowTitleWrap
                    ? "whitespace-normal max-w-4xl type-hero"
                    : "whitespace-normal sm:whitespace-nowrap max-w-full type-hero"
                } text-center [text-wrap:balance] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]`
          }
        >
          {titleLine2}
        </span>
      </h1>

      {/* 3. Subtítulos y Copys Descriptivos */}
      <div
        className={`hero-content-item flex flex-col gap-2.5 mx-auto ${
          hasTitleLogo ? "max-w-[46ch] mb-6 sm:mb-7" : "max-w-[54ch] mb-6 sm:mb-7"
        }`}
      >
        {subtitlePrimary && (
          <p
            className={
              hasTitleLogo
                ? "font-body text-sm sm:text-[15px] md:text-base font-normal leading-relaxed text-gold-100/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                : "type-lead font-medium text-gold-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
            }
          >
            <RichText text={subtitlePrimary} strongClassName="font-semibold text-white" />
          </p>
        )}
        {subtitleSecondary && (
          <p
            className="type-body text-gold-100/95 [text-shadow:0_2px_3px_rgba(0,0,0,1),0_6px_18px_rgba(0,0,0,0.95)]"
          >
            <RichText text={subtitleSecondary} strongClassName="font-semibold text-gold-200" />
          </p>
        )}
        {subtitleTertiary && (
          <p
            className="type-body text-gold-100/95 [text-shadow:0_2px_3px_rgba(0,0,0,1),0_6px_18px_rgba(0,0,0,0.95)]"
          >
            <RichText text={subtitleTertiary} strongClassName="font-semibold text-gold-200" />
          </p>
        )}
      </div>

      {/* 4. Botón CTA */}
      <div className="hero-content-item flex flex-col items-center gap-3.5 w-full sm:w-auto max-w-full">
        <a
          href={ctaHref}
          target={isInternalLink ? undefined : "_blank"}
          rel={isInternalLink ? undefined : "noopener noreferrer"}
          className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2.5 px-5 sm:px-9 py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-plum-950 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-center shadow-xl shadow-gold-950/50 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
        </a>

        {ctaFootnote && (
          <p className="font-display italic text-sm sm:text-base md:text-lg text-gold-200/95 max-w-xl leading-snug [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
            {ctaFootnote}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <HeroFullWindowWrapper backgroundNode={BackgroundNode} contentNode={ContentNode} />
  );
}

function HeroFullWindowWrapper({
  backgroundNode,
  contentNode,
}: {
  backgroundNode: React.ReactNode;
  contentNode: React.ReactNode;
}) {
  return (
    <HeroRevealWrapper
      backgroundNode={backgroundNode}
      contentNode={contentNode}
    />
  );
}
