import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import type { CalendarEventLinks } from "@/lib/calendar-links";
import SupportFooter from "@/components/sections/thank-you/common/SupportFooter";

export type CirclePresaleVariant =
  | "anual"
  | "trimestral"
  | "iniciacion"
  | "general";

export interface CirclePresaleThankYouProps {
  readonly variant: CirclePresaleVariant;
  readonly userName?: string;
  readonly userEmail?: string;
  readonly orderNumber?: string;
}

interface MilestoneItem {
  readonly stepNumber: string;
  readonly dateLabel: string;
  readonly title: string;
  readonly description: string;
  readonly surfaceClass: string;
}

interface LiveSessionSummary {
  readonly number: string;
  readonly title: string;
  readonly dateLabel: string;
  readonly timeLabel: string;
  readonly summary: string;
}

interface VariantContent {
  readonly eyebrow: string;
  readonly showAlmaPresenteMark: boolean;
  readonly titlePrefix: string;
  readonly fallbackTitle: string;
  readonly subtitle: string;
  readonly whatsappTitle: string;
  readonly whatsappDescription: string;
  readonly whatsappCtaLabel: string;
  readonly whatsappUrl: string;
  readonly onboardingBannerWhatsappUrl: string;
  readonly supportWhatsappUrl: string;
  readonly heroImageSrc: string;
  readonly heroImageAlt: string;
  readonly heroImagePosition: string;
  readonly openingCardTitle: string;
  readonly openingCardDate: string;
  readonly openingCardNote: string;
  readonly circleAccessUrl: string;
  readonly circleAccessCtaLabel: string;
  readonly timelineHeading: string;
  readonly timelineIntro: string;
  readonly milestones: readonly MilestoneItem[];
  readonly annualBonus?: {
    readonly heading: string;
    readonly datesLine: string;
    readonly description: string;
    readonly highlights: readonly string[];
    readonly whatsappUrl: string;
    readonly whatsappCtaLabel: string;
    readonly whatsappHelper: string;
  };
  readonly iniciacionSchedule?: {
    readonly heading: string;
    readonly intro: string;
    readonly sessions: readonly LiveSessionSummary[];
    readonly recordingNote: string;
    readonly rolloverNote: string;
  };
  readonly checklistHeading: string;
  readonly checklistItems: readonly string[];
  readonly calendarHeading: string;
  readonly calendarIntro: string;
  readonly calendarEvents: readonly CalendarEventLinks[];
  readonly closingQuote: string;
  readonly closingNote: string;
}

const INICIACION_SESSIONS: readonly LiveSessionSummary[] =
  SCHEDULE_CONFIG.initiation.sessions.map((session) => ({
    number: session.number,
    title: session.title,
    dateLabel: session.dateLabel,
    timeLabel: session.timeShortLabel,
    summary: session.summary,
  }));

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

function sanitizeOrderNumber(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().replace(/\s+/g, "");
  if (!trimmed) return undefined;
  return trimmed.slice(0, 40);
}

function getVariantContent(variant: CirclePresaleVariant): VariantContent {
  const { onboarding: apOnboarding } = almaPresenteConfig;
  const { onboarding: iniOnboarding } = iniciacionConfig;
  const { membership, initiation, circleUrl } = SCHEDULE_CONFIG;

  const baseChecklist: readonly string[] = [
    "Revisa tu bandeja de entrada (y carpetas Spam o Promociones) para guardar tu comprobante de compra y tu correo de bienvenida.",
    `Agrega ${siteConfig.contact.email} a tus contactos seguros para recibir todos los recordatorios y enlaces de Zoom sin demoras.`,
    "Ingresa a nuestra plataforma en Circle (desde web o desde la app móvil «Circle Communities») usando exactamente el mismo correo con el que realizaste tu compra.",
    "Prepara una libreta dedicada para tu proceso, los ejercicios en WhatsApp y los próximos encuentros en vivo.",
  ];

  if (variant === "anual") {
    return {
      eyebrow: "Inscripción confirmada · Plan Anual Alma Presente",
      showAlmaPresenteMark: true,
      titlePrefix: "Bienvenido a tu año en Alma Presente,",
      fallbackTitle: "Bienvenido a tu año en Alma Presente",
      subtitle: `Tu lugar está confirmado por 12 meses, incluyendo tu Iniciación Akáshica en Vivo (${initiation.liveDatesLabel}). Ya tienes acceso directo a nuestra plataforma en Circle; la programación mensual oficial comienza el ${membership.startDateLabel}.`,
      whatsappTitle: "Tu primer paso hoy: únete a la comunidad de WhatsApp",
      whatsappDescription:
        "En este grupo compartimos avisos clave, ejercicios de bienvenida y recordatorios para caminar acompañados durante todo el año.",
      whatsappCtaLabel: "UNIRME A LA COMUNIDAD DE WHATSAPP",
      whatsappUrl: apOnboarding.whatsappCommunityUrl,
      onboardingBannerWhatsappUrl: buildWhatsAppUrl(
        "¡Hola! Ya estoy dentro del Plan Anual de Alma Presente 💜 Quiero activar mi bienvenida personalizada."
      ),
      supportWhatsappUrl: buildWhatsAppUrl(
        "Hola, acabo de inscribirme al Plan Anual de Alma Presente y necesito ayuda con mi acceso o tengo una consulta."
      ),
      heroImageSrc: "/tamara/tamara9.jpg",
      heroImageAlt: "Tamara Ciriza, fundadora de Alma Presente y Akashic Records Community",
      heroImagePosition: "50% 18%",
      openingCardTitle: "Plataforma exclusiva (Circle)",
      openingCardDate: "Acceso directo activo hoy",
      openingCardNote: `Ya puedes ingresar a Circle con el mismo correo de tu compra para explorar la bienvenida y los materiales. La programación mensual en vivo comienza el ${membership.startDateLabel}.`,
      circleAccessUrl: circleUrl,
      circleAccessCtaLabel: "ENTRAR A CIRCLE AHORA",
      timelineHeading: "Tus primeros pasos en Alma Presente",
      timelineIntro:
        "Tu compra ya está registrada y tu acceso a Circle está activo. Este es el recorrido simple para comenzar tu año en comunidad:",
      milestones: [
        {
          stepNumber: "01",
          dateLabel: "Hoy",
          title: "Ingresa a Circle y a WhatsApp",
          description:
            "Entra hoy mismo a nuestra plataforma en Circle con tu correo de compra y súmate a la comunidad de WhatsApp de Alma Presente y al grupo de tu Iniciación en Vivo.",
          surfaceClass: "bg-surface-page border-border-default",
        },
        {
          stepNumber: "02",
          dateLabel: membership.startDateLabel,
          title: "Inicio oficial de la programación mensual",
          description:
            "Arranca el ritmo mensual de Alma Presente: Update Akáshico privado, meditaciones semanales los jueves, workbook descargable y Círculo de Integración.",
          surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
        },
        {
          stepNumber: "03",
          dateLabel: initiation.liveDatesShortLabel,
          title: "Tu Iniciación Akáshica en Vivo bonificada",
          description: `Tres sábados en vivo por Zoom (${initiation.scheduleShortLabel}) con Tamara Ciriza. Todas las clases quedan grabadas en Circle.`,
          surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
        },
      ],
      annualBonus: {
        heading: "Tu bonus incluido: Iniciación Akáshica en Vivo",
        datesLine: initiation.datesShortBadge,
        description:
          "Al elegir el Plan Anual tienes bonificada al 100% tu participación en las tres jornadas en vivo con Tamara. Súmate también al grupo exclusivo de Iniciación para recibir consignas y los enlaces de Zoom:",
        highlights: [
          `3 encuentros en vivo por Zoom (${initiation.liveDatesLabel}) con Tamara Ciriza y grabaciones en Circle.`,
          "Manual digital El ABC Akáshico y bitácora de acompañamiento de 21 días.",
          "Meditaciones guiadas y Masterclass Era de Acuario disponibles en tu plataforma.",
        ],
        whatsappUrl: apOnboarding.iniciacionWhatsappCommunityUrl,
        whatsappCtaLabel: "UNIRME AL GRUPO DE INICIACIÓN",
        whatsappHelper: `Grupo exclusivo para recibir consignas previas y los enlaces de Zoom del ${initiation.liveDatesShortLabel}.`,
      },
      checklistHeading: "Cuatro detalles prácticos para tu tranquilidad",
      checklistItems: baseChecklist,
      calendarHeading: "Agenda tus fechas clave",
      calendarIntro:
        "Bloquea desde hoy el inicio oficial de la programación mensual de Alma Presente y tus tres jornadas en vivo de Iniciación.",
      calendarEvents: [
        apOnboarding.calendarEvents.officialStart,
        ...iniOnboarding.calendarEvents,
      ],
      closingQuote:
        "Gracias por regalarte un año entero de presencia, escucha y acompañamiento. Nos espera un 2027 profundo y muy luminoso en comunidad.",
      closingNote: "Tamara Ciriza, fundadora de Akashic Records Community",
    };
  }

  if (variant === "trimestral") {
    return {
      eyebrow: "Inscripción confirmada · Plan Trimestral Alma Presente",
      showAlmaPresenteMark: true,
      titlePrefix: "Bienvenido a Alma Presente,",
      fallbackTitle: "Bienvenido a Alma Presente",
      subtitle: `Tu Membresía Trimestral está confirmada. Ya tienes acceso directo a nuestra plataforma en Circle; la programación mensual oficial comienza el ${membership.startDateLabel}.`,
      whatsappTitle: "Tu primer paso hoy: únete a la comunidad de WhatsApp",
      whatsappDescription:
        "En este grupo compartimos avisos clave, ejercicios de bienvenida y los recordatorios de cada encuentro mensual y semanal.",
      whatsappCtaLabel: "UNIRME A LA COMUNIDAD DE WHATSAPP",
      whatsappUrl: apOnboarding.whatsappCommunityUrl,
      onboardingBannerWhatsappUrl: buildWhatsAppUrl(
        "¡Hola! Ya estoy dentro del Plan Trimestral de Alma Presente 💜 Quiero activar mi bienvenida personalizada."
      ),
      supportWhatsappUrl: buildWhatsAppUrl(
        "Hola, acabo de inscribirme al Plan Trimestral de Alma Presente y necesito ayuda con mi acceso o tengo una consulta."
      ),
      heroImageSrc: "/tamara/tamara9.jpg",
      heroImageAlt: "Tamara Ciriza, fundadora de Alma Presente y Akashic Records Community",
      heroImagePosition: "50% 18%",
      openingCardTitle: "Plataforma exclusiva (Circle)",
      openingCardDate: "Acceso directo activo hoy",
      openingCardNote: `Ya puedes ingresar a Circle con el mismo correo de tu compra para explorar la comunidad y el curso grabado de Iniciación. La programación en vivo arranca el ${membership.startDateLabel}.`,
      circleAccessUrl: circleUrl,
      circleAccessCtaLabel: "ENTRAR A CIRCLE AHORA",
      timelineHeading: "Tus primeros pasos en Alma Presente",
      timelineIntro:
        "Tu lugar ya está asegurado y tu acceso a Circle está habilitado. Estos son los tres pasos clave para comenzar:",
      milestones: [
        {
          stepNumber: "01",
          dateLabel: "Hoy",
          title: "Únete a la comunidad de WhatsApp",
          description:
            "Súmate ahora al grupo privado de Alma Presente para recibir recordatorios semanales y avisos de cada encuentro en vivo.",
          surfaceClass: "bg-surface-page border-border-default",
        },
        {
          stepNumber: "02",
          dateLabel: "Desde hoy",
          title: "Explora tu espacio en Circle",
          description:
            "Ingresa desde web o la app móvil de Circle para recorrer el área de bienvenida y el curso grabado de Iniciación a los Registros Akáshicos a tu ritmo.",
          surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
        },
        {
          stepNumber: "03",
          dateLabel: membership.startDateLabel,
          title: "Inicio oficial de la programación mensual",
          description:
            "Comienzan tus encuentros en vivo: Update Akáshico mensual, meditaciones semanales todos los jueves, workbooks y Círculos de Integración.",
          surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
        },
      ],
      checklistHeading: "Cuatro detalles prácticos para tu tranquilidad",
      checklistItems: baseChecklist,
      calendarHeading: "Agenda tu fecha clave",
      calendarIntro:
        "Reserva desde hoy en tu calendario el inicio oficial de la programación mensual de Alma Presente.",
      calendarEvents: [apOnboarding.calendarEvents.officialStart],
      closingQuote:
        "Qué alegría recibirte en esta nueva etapa. Este espacio existe para que puedas volver a ti cada mes con calma, claridad y compañía.",
      closingNote: "Tamara Ciriza, fundadora de Akashic Records Community",
    };
  }

  if (variant === "iniciacion") {
    return {
      eyebrow: `Inscripción confirmada · Iniciación Akáshica ${initiation.editionLabel}`,
      showAlmaPresenteMark: false,
      titlePrefix: "Bienvenido a tu Iniciación Akáshica,",
      fallbackTitle: "Bienvenido a tu Iniciación Akáshica",
      subtitle: `Tu lugar para las tres jornadas en vivo (${initiation.liveDatesLabel}) está confirmado. Ya tienes acceso directo a nuestra plataforma en Circle y al grupo de WhatsApp de tu edición.`,
      whatsappTitle: "Tu primer paso hoy: únete al grupo de WhatsApp de Iniciación",
      whatsappDescription:
        "En este grupo compartimos avisos de preparación, ejercicios previos y los enlaces directos de Zoom para cada una de las tres jornadas en vivo.",
      whatsappCtaLabel: "UNIRME AL GRUPO DE WHATSAPP",
      whatsappUrl: iniOnboarding.whatsappCommunityUrl,
      onboardingBannerWhatsappUrl: buildWhatsAppUrl(
        "¡Hola! Ya estoy dentro de la Iniciación Akáshica en Vivo 💜 Quiero activar mi bienvenida personalizada."
      ),
      supportWhatsappUrl: buildWhatsAppUrl(
        "Hola, acabo de inscribirme a la Iniciación Akáshica en Vivo y necesito ayuda con mi acceso o tengo una consulta."
      ),
      heroImageSrc: "/tamara/tamara10.jpg",
      heroImageAlt: "Tamara Ciriza guiando un encuentro de Iniciación Akáshica",
      heroImagePosition: "50% 22%",
      openingCardTitle: "Plataforma exclusiva (Circle)",
      openingCardDate: "Acceso directo activo hoy",
      openingCardNote:
        "Ya puedes ingresar a Circle con el mismo correo de tu compra para encontrar tu espacio de bienvenida, materiales preparatorios y grabaciones.",
      circleAccessUrl: circleUrl,
      circleAccessCtaLabel: "ENTRAR A CIRCLE AHORA",
      timelineHeading: "Tu recorrido de preparación",
      timelineIntro:
        "Todo está organizado paso a paso para que llegues con calma y claridad a nuestra primera jornada en vivo:",
      milestones: [
        {
          stepNumber: "01",
          dateLabel: "Hoy",
          title: "Únete al grupo de WhatsApp",
          description:
            "Ingresa al grupo privado de Iniciación Akáshica para recibir avisos importantes y los enlaces de Zoom antes de cada encuentro.",
          surfaceClass: "bg-surface-page border-border-default",
        },
        {
          stepNumber: "02",
          dateLabel: "Desde hoy",
          title: "Explora tu espacio en Circle",
          description:
            "Ingresa ahora mismo a Circle con tu correo de compra para acceder al espacio de bienvenida, el manual digital El ABC Akáshico y meditaciones preparatorias.",
          surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
        },
        {
          stepNumber: "03",
          dateLabel: initiation.liveDatesShortLabel,
          title: "Tres sábados de formación en vivo",
          description: `Nos encontramos por Zoom de ${initiation.scheduleLabel}. Si no puedes asistir a alguna jornada, la grabación queda disponible en Circle.`,
          surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
        },
      ],
      iniciacionSchedule: {
        heading: "Tus tres jornadas en vivo por Zoom",
        intro:
          "Cada encuentro dura 3 horas y 30 minutos (10 horas y 30 minutos de formación guiada en vivo) para aprender a abrir, leer y cerrar tus propios Registros Akáshicos con confianza.",
        sessions: INICIACION_SESSIONS,
        recordingNote:
          "Todas las sesiones quedan grabadas y disponibles dentro de Circle dentro de las 24 horas posteriores a cada encuentro.",
        rolloverNote:
          "¿Te gustaría continuar luego en el Plan Anual de Alma Presente? Como alumno/a de la Iniciación cuentas con una atención preferencial: escríbenos al finalizar para conocerla.",
      },
      checklistHeading: "Cuatro detalles prácticos antes de empezar",
      checklistItems: baseChecklist,
      calendarHeading: "Agenda tus tres encuentros en vivo",
      calendarIntro: `Guarda desde hoy en tu calendario las tres jornadas en vivo (${initiation.liveDatesLabel}).`,
      calendarEvents: iniOnboarding.calendarEvents,
      closingQuote:
        "Elegiste abrir un espacio sagrado de escucha con tu alma. Será un honor acompañarte paso a paso en esta iniciación.",
      closingNote: "Tamara Ciriza, fundadora de Akashic Records Community",
    };
  }

  return {
    eyebrow: "Inscripción confirmada · Membresía Alma Presente",
    showAlmaPresenteMark: true,
    titlePrefix: "Bienvenido a Alma Presente,",
    fallbackTitle: "Bienvenido a Alma Presente",
    subtitle: `Tu lugar en nuestra comunidad está confirmado. Ya tienes acceso directo a nuestra plataforma en Circle; la programación mensual oficial comienza el ${membership.startDateLabel}.`,
    whatsappTitle: "Tu primer paso hoy: únete a la comunidad de WhatsApp",
    whatsappDescription:
      "En este grupo compartimos avisos clave, ejercicios de bienvenida y los recordatorios de cada encuentro en vivo.",
    whatsappCtaLabel: "UNIRME A LA COMUNIDAD DE WHATSAPP",
    whatsappUrl: apOnboarding.whatsappCommunityUrl,
    onboardingBannerWhatsappUrl: buildWhatsAppUrl(
      "¡Hola! Ya estoy dentro de Alma Presente 💜 Quiero activar mi bienvenida personalizada."
    ),
    supportWhatsappUrl: buildWhatsAppUrl(
      "Hola, acabo de inscribirme a Alma Presente y necesito ayuda con mi acceso o tengo una consulta."
    ),
    heroImageSrc: "/tamara/tamara9.jpg",
    heroImageAlt: "Tamara Ciriza, fundadora de Alma Presente y Akashic Records Community",
    heroImagePosition: "50% 18%",
    openingCardTitle: "Plataforma exclusiva (Circle)",
    openingCardDate: "Acceso directo activo hoy",
    openingCardNote: `Ya puedes ingresar a Circle con el mismo correo de tu compra. La programación mensual en vivo comienza el ${membership.startDateLabel}.`,
    circleAccessUrl: circleUrl,
    circleAccessCtaLabel: "ENTRAR A CIRCLE AHORA",
    timelineHeading: "Tus primeros pasos en Alma Presente",
    timelineIntro:
      "Tu compra está confirmada y tu acceso a Circle ya está habilitado. Estos son los tres pasos clave para comenzar:",
    milestones: [
      {
        stepNumber: "01",
        dateLabel: "Hoy",
        title: "Únete a la comunidad de WhatsApp",
        description:
          "Ingresa hoy mismo al grupo privado de Alma Presente para recibir recordatorios semanales y novedades de cada encuentro.",
        surfaceClass: "bg-surface-page border-border-default",
      },
      {
        stepNumber: "02",
        dateLabel: "Desde hoy",
        title: "Ingresa a nuestra plataforma en Circle",
        description:
          "Accede desde web o la app móvil de Circle con tu correo de compra para explorar tus espacios de comunidad y materiales de bienvenida.",
        surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
      },
      {
        stepNumber: "03",
        dateLabel: membership.startDateLabel,
        title: "Inicio oficial de Alma Presente",
        description:
          "Comienza la programación mensual en vivo: Update Akáshico, meditaciones semanales, workbook mensual y Círculo de Integración.",
        surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
      },
    ],
    checklistHeading: "Cuatro detalles prácticos para tu tranquilidad",
    checklistItems: baseChecklist,
    calendarHeading: "Agenda tu fecha clave",
    calendarIntro:
      "Reserva desde hoy en tu calendario el inicio oficial de la programación mensual de Alma Presente.",
    calendarEvents: [apOnboarding.calendarEvents.officialStart],
    closingQuote:
      "Gracias por elegir recorrer este nuevo ciclo acompañada. Te esperamos con los brazos abiertos en nuestra comunidad.",
    closingNote: "Tamara Ciriza, fundadora de Akashic Records Community",
  };
}

export default function CirclePresaleThankYou({
  variant,
  userName,
  userEmail,
  orderNumber,
}: CirclePresaleThankYouProps) {
  const content = getVariantContent(variant);
  const cleanName = sanitizeDisplayName(userName);
  const cleanEmail = sanitizeDisplayEmail(userEmail);
  const cleanOrder = sanitizeOrderNumber(orderNumber);

  const heroTitle = cleanName
    ? `${content.titlePrefix} ${cleanName}`
    : content.fallbackTitle;

  return (
    <div className="relative w-full min-h-[100dvh] bg-surface-secondary text-plum-950 overflow-x-clip">
      {/* Banner superior fino de alto contraste: bienvenida personalizada en 24h en 1 toque */}
      <div className="relative z-20 w-full bg-plum-950 text-white border-b border-gold-400/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2.5 text-center sm:text-left">
          <p className="font-body text-xs sm:text-[13px] font-normal text-white/95 leading-snug flex items-center justify-center sm:justify-start gap-2">
            <Sparkles
              className="w-3.5 h-3.5 text-gold-400 shrink-0 hidden sm:inline-block"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-gold-300">
                Activa tu bienvenida personalizada en 24 h:
              </strong>{" "}
              avísanos por WhatsApp que ya estás dentro.
            </span>
          </p>

          <a
            href={content.onboardingBannerWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-surface-action-gold hover:bg-surface-action-gold-hover px-3.5 py-1.5 font-body text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-text-on-gold shadow-xs transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
            <span>Avisar por WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Veladura ambiental cálida coherente con la paleta pergamino */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(206,139,52,0.11)_0%,rgba(244,241,248,0.45)_48%,rgba(250,249,247,0)_100%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-8 lg:pt-10 pb-14 sm:pb-20">
        {/* Cabecera mínima de marca */}
        <header className="pp-hero-item mb-7 sm:mb-9 flex flex-wrap items-center justify-between gap-4">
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

          {content.showAlmaPresenteMark && (
            <Image
              src="/membresia/AlmaPresentelogo-plum.png"
              alt="Alma Presente"
              width={520}
              height={218}
              priority
              sizes="(max-width: 640px) 115px, 145px"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          )}
        </header>

        {/* SECCIÓN 1: Hero Split de Confirmación + CTA Principal de WhatsApp */}
        <section
          aria-labelledby="post-purchase-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="pp-hero-item inline-flex items-center gap-2 type-label text-gold-700 mb-3">
              <CheckCircle2
                className="w-4 h-4 text-gold-700 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>{content.eyebrow}</span>
            </p>

            <h1
              id="post-purchase-heading"
              className="pp-hero-item font-display italic font-normal text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.14] tracking-[-0.02em] text-plum-950 pb-1.5 mb-4"
            >
              {heroTitle}
            </h1>

            <p className="pp-hero-item font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[58ch] mb-6">
              {content.subtitle}
            </p>

            {(cleanEmail || cleanOrder) && (
              <div className="pp-hero-item mb-6 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-border-default bg-surface-page px-4 py-2.5 text-xs font-body text-plum-600">
                {cleanEmail && (
                  <span>
                    Correo registrado:{" "}
                    <strong className="font-semibold text-plum-950 break-all">
                      {cleanEmail}
                    </strong>
                  </span>
                )}
                {cleanOrder && (
                  <span>
                    Referencia:{" "}
                    <strong className="font-semibold text-plum-950">
                      {cleanOrder}
                    </strong>
                  </span>
                )}
              </div>
            )}

            {/* Tarjeta protagonista de acceso inmediato a WhatsApp */}
            <div className="pp-hero-item w-full max-w-xl rounded-2xl border border-gold-400/45 bg-surface-page p-5 sm:p-6 shadow-[0_18px_46px_rgba(51,30,69,0.08)]">
              <div className="flex items-start gap-3 mb-4">
                <span className="w-10 h-10 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle
                    className="w-5 h-5 text-gold-700"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 className="font-body text-sm sm:text-base font-semibold text-plum-950 mb-1">
                    {content.whatsappTitle}
                  </h2>
                  <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed">
                    {content.whatsappDescription}
                  </p>
                </div>
              </div>

              <a
                href={content.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover px-5 sm:px-6 py-3 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-text-on-gold shadow-[0_10px_24px_rgba(148,101,51,0.24)] transition-all duration-200 active:scale-[0.98] text-center"
              >
                <span>{content.whatsappCtaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Columna visual derecha: Fotografía real de Tamara + Ficha oficial de apertura */}
          <div className="pp-hero-item lg:col-span-5">
            <div className="rounded-2xl border border-border-default bg-surface-page overflow-hidden shadow-[0_22px_56px_rgba(51,30,69,0.09)]">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden bg-surface-tertiary">
                <Image
                  src={content.heroImageSrc}
                  alt={content.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  style={{ objectPosition: content.heroImagePosition }}
                  className="object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 bg-surface-page border-t border-border-default">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles
                      className="w-4 h-4 text-gold-700"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex-1">
                    <p className="font-body text-xs font-semibold text-gold-700 mb-0.5">
                      {content.openingCardTitle}
                    </p>
                    <p className="font-display italic font-normal text-2xl sm:text-[1.75rem] leading-[1.16] text-plum-950 pb-1">
                      {content.openingCardDate}
                    </p>
                    <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed mt-1">
                      {content.openingCardNote}
                    </p>
                    <a
                      href={content.circleAccessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-plum-950 hover:bg-[#46295e] px-4 py-2.5 font-body text-xs font-bold uppercase tracking-[0.1em] text-white transition-all duration-200"
                    >
                      <span>{content.circleAccessCtaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: Línea de Tiempo en 3 Hitos + Bloque específico de producto */}
        <section
          aria-labelledby="onboarding-timeline-heading"
          className="pp-reveal mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-border-default"
        >
          <div className="max-w-3xl text-left">
            <h2
              id="onboarding-timeline-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.14] tracking-[-0.02em] text-plum-950 pb-1.5 mb-3"
            >
              {content.timelineHeading}
            </h2>
            <p className="font-body text-sm sm:text-base font-light text-plum-600 leading-relaxed max-w-[60ch]">
              {content.timelineIntro}
            </p>
          </div>

          <div className="pp-milestones-grid mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {content.milestones.map((item) => (
              <article
                key={item.stepNumber}
                className={`pp-milestone rounded-2xl border p-6 flex flex-col justify-between gap-4 ${item.surfaceClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-plum-950 text-white font-body text-xs font-semibold">
                      {item.stepNumber}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-default bg-surface-page/90 px-3 py-1 font-body text-xs font-medium text-gold-700">
                      <Clock
                        className="w-3.5 h-3.5 shrink-0"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{item.dateLabel}</span>
                    </span>
                  </div>

                  <h3 className="font-display italic font-normal text-2xl leading-[1.18] text-plum-950 pb-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm font-light text-plum-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Bloque Bonus exclusivo para Plan Anual (con 2do grupo de WhatsApp de Iniciación) */}
          {content.annualBonus && (
            <div className="pp-reveal mt-8 rounded-2xl border border-gold-400/45 bg-surface-lavender/80 p-6 sm:p-8 shadow-[0_14px_38px_rgba(51,30,69,0.06)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-7 text-left">
                  <div className="inline-flex items-center gap-2 rounded-full bg-surface-page border border-gold-400/40 px-3.5 py-1 text-xs font-body font-semibold text-gold-700 mb-3">
                    <Sparkles
                      className="w-3.5 h-3.5 shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>Beneficio incluido en tu Plan Anual</span>
                  </div>

                  <h3 className="font-display italic font-normal text-2xl sm:text-3xl leading-[1.16] text-plum-950 pb-1 mb-2">
                    {content.annualBonus.heading}
                  </h3>

                  <p className="inline-flex items-center gap-2 font-body text-xs sm:text-sm font-semibold text-plum-950 mb-3">
                    <Calendar
                      className="w-4 h-4 text-gold-700 shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{content.annualBonus.datesLine}</span>
                  </p>

                  <p className="font-body text-sm font-light text-plum-600 leading-relaxed mb-4">
                    {content.annualBonus.description}
                  </p>

                  <ul className="space-y-2">
                    {content.annualBonus.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 font-body text-xs sm:text-sm text-plum-950 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-gold-700 shrink-0 mt-0.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-border-default bg-surface-page p-5 sm:p-6">
                    <p className="font-body text-sm font-semibold text-plum-950 mb-2">
                      Segundo acceso importante para tu Iniciación
                    </p>
                    <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed mb-5">
                      {content.annualBonus.whatsappHelper}
                    </p>
                    <a
                      href={content.annualBonus.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[50px] group inline-flex items-center justify-center gap-2 rounded-xl bg-plum-950 hover:bg-[#46295e] px-5 py-3 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.09em] text-white shadow-[0_10px_24px_rgba(51,30,69,0.2)] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{content.annualBonus.whatsappCtaLabel}</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bloque de Cronograma En Vivo exclusivo para Iniciación Akáshica */}
          {content.iniciacionSchedule && (
            <div className="pp-reveal mt-8 rounded-2xl border border-gold-400/35 bg-surface-page p-6 sm:p-8 shadow-[0_14px_38px_rgba(51,30,69,0.06)]">
              <div className="max-w-3xl text-left mb-6">
                <h3 className="font-display italic font-normal text-2xl sm:text-3xl leading-[1.16] text-plum-950 pb-1 mb-2">
                  {content.iniciacionSchedule.heading}
                </h3>
                <p className="font-body text-sm font-light text-plum-600 leading-relaxed">
                  {content.iniciacionSchedule.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {content.iniciacionSchedule.sessions.map((session) => (
                  <div
                    key={session.number}
                    className="rounded-xl border border-border-default bg-surface-secondary/75 p-5 flex flex-col gap-2"
                  >
                    <span className="font-body text-xs font-semibold text-gold-700">
                      {session.dateLabel} · {session.timeLabel}
                    </span>
                    <h4 className="font-display italic font-normal text-xl leading-[1.2] text-plum-950 pb-0.5">
                      {session.title}
                    </h4>
                    <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed">
                      {session.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-border-default flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm font-body text-plum-600">
                <p className="font-light leading-relaxed">
                  {content.iniciacionSchedule.recordingNote}
                </p>
                <p className="font-medium text-plum-950 shrink-0 sm:max-w-sm sm:text-right">
                  {content.iniciacionSchedule.rolloverNote}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* SECCIÓN 3: Checklist Práctica + Botones de Calendario */}
        <section
          aria-labelledby="preparation-calendar-heading"
          className="pp-reveal mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-border-default grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Izquierda: Checklist práctica anti-spam y correo de acceso */}
          <div className="lg:col-span-5 rounded-2xl border border-border-default bg-surface-page p-6 sm:p-7 shadow-[0_12px_32px_rgba(51,30,69,0.05)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0">
                <Mail
                  className="w-4 h-4 text-gold-700"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <h2
                id="preparation-calendar-heading"
                className="font-display italic font-normal text-2xl sm:text-[1.75rem] leading-[1.18] text-plum-950 pb-1"
              >
                {content.checklistHeading}
              </h2>
            </div>

            <ul className="space-y-3.5">
              {content.checklistItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed"
                >
                  <Check
                    className="w-4 h-4 text-gold-700 shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 pt-4 border-t border-border-default/70 font-body text-xs text-plum-600">
              Remitente oficial:{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-gold-700 hover:text-plum-950 underline underline-offset-4 decoration-gold-400/50 transition-colors break-all"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>

          {/* Derecha: Widgets de Google Calendar / Apple iCal / Outlook */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="text-left mb-1">
              <h2 className="font-display italic font-normal text-2xl sm:text-3xl leading-[1.16] text-plum-950 pb-1 mb-1.5">
                {content.calendarHeading}
              </h2>
              <p className="font-body text-sm font-light text-plum-600 leading-relaxed max-w-[56ch]">
                {content.calendarIntro}
              </p>
            </div>

            {content.calendarEvents.map((calEvent) => (
              <div
                key={calEvent.id}
                className="rounded-2xl border border-border-default bg-surface-page p-5 sm:p-6 shadow-[0_8px_24px_rgba(51,30,69,0.04)] flex flex-col gap-4"
              >
                <div className="flex items-start gap-3.5 text-left">
                  <span className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-400/30 text-gold-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-plum-950 leading-snug">
                      {calEvent.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm font-light text-plum-600 mt-1">
                      {calEvent.dateLabel} · {calEvent.timeLabel}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:pl-[54px]">
                  <a
                    href={calEvent.googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agregar ${calEvent.title} a Google Calendar`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-secondary border border-border-default hover:border-gold-400 hover:bg-surface-tertiary/60 text-plum-950 font-sans text-xs font-semibold transition-all whitespace-nowrap"
                  >
                    <span>Google Calendar</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-gold-700"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={calEvent.iCalUrl}
                    download={calEvent.downloadFilename}
                    aria-label={`Agregar ${calEvent.title} a Apple / iCal`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-secondary border border-border-default hover:border-gold-400 hover:bg-surface-tertiary/60 text-plum-950 font-sans text-xs font-medium transition-all whitespace-nowrap"
                  >
                    <span>Apple / iCal</span>
                    <Download
                      className="w-3.5 h-3.5 text-gold-700"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={calEvent.outlookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agregar ${calEvent.title} a Outlook`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-secondary border border-border-default hover:border-gold-400 hover:bg-surface-tertiary/60 text-plum-950 font-sans text-xs font-medium transition-all whitespace-nowrap"
                  >
                    <span>Outlook</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-gold-700"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECCIÓN 4: Cierre Cálido con Fotografía Real + Soporte */}
        <section
          aria-label="Mensaje de bienvenida de Tamara Ciriza"
          className="pp-reveal mt-16 sm:mt-20 rounded-2xl border border-border-default bg-surface-page overflow-hidden shadow-[0_14px_38px_rgba(51,30,69,0.06)] grid grid-cols-1 md:grid-cols-12 items-center"
        >
          <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[240px] w-full bg-surface-tertiary">
            <Image
              src="/membresia/MEDITACION/0H6A5828.jpg"
              alt="Integrantes compartiendo un encuentro en círculo de Akashic Records Community"
              fill
              sizes="(max-width: 768px) 100vw, 440px"
              className="object-cover object-center"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 text-left">
            <blockquote className="font-display italic font-normal text-2xl sm:text-[1.85rem] leading-[1.24] text-plum-950 pb-1 mb-3">
              “{content.closingQuote}”
            </blockquote>
            <p className="font-body text-xs sm:text-sm font-medium text-gold-700">
              {content.closingNote}
            </p>
          </div>
        </section>

        {/* Pie de soporte dedicado (WhatsApp oficial de Akashic) */}
        <SupportFooter
          title="¿Tienes algún inconveniente con tu compra o necesitas ayuda con tus accesos?"
          subtitle="Escríbenos directamente a nuestro WhatsApp oficial y nuestro equipo te ayudará a resolverlo a la brevedad."
          whatsappUrl={content.supportWhatsappUrl}
          whatsappCtaLabel="Escribirnos por WhatsApp"
          showCopyright={false}
          className="mt-14"
        />
      </div>
    </div>
  );
}
