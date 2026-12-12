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
  Lock,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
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
  readonly heroImageSrc: string;
  readonly heroImageAlt: string;
  readonly heroImagePosition: string;
  readonly openingCardTitle: string;
  readonly openingCardDate: string;
  readonly openingCardNote: string;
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

const INICIACION_SESSIONS: readonly LiveSessionSummary[] = [
  {
    number: "01",
    title: "Jornada 1: Recordar y Conectar",
    dateLabel: "Sábado 16 de enero de 2027",
    timeLabel: "10:00 a 13:30 h (México)",
    summary:
      "Fundamentos de los Registros Akáshicos, autonomía espiritual, Maestros y Guías, y preparación de tu espacio sagrado.",
  },
  {
    number: "02",
    title: "Jornada 2: Escuchar y Calibrar",
    dateLabel: "Sábado 23 de enero de 2027",
    timeLabel: "10:00 a 13:30 h (México)",
    summary:
      "Oración sagrada de apertura y cierre, canales de percepción, discernimiento y tu primera práctica guiada.",
  },
  {
    number: "03",
    title: "Jornada 3: Integrar y Sostener",
    dateLabel: "Sábado 30 de enero de 2027",
    timeLabel: "10:00 a 13:30 h (México)",
    summary:
      "Preguntas profundas, lectura personal completa y diseño de tu Mapa de Práctica Espiritual cotidiana.",
  },
];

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

  const baseChecklist: readonly string[] = [
    "Revisa tu bandeja de entrada (y carpetas Spam o Promociones) para guardar tu comprobante de compra y tu correo de bienvenida.",
    `Agrega ${siteConfig.contact.email} a tus contactos seguros para recibir sin demoras el aviso de apertura el 1 de enero.`,
    "Recuerda el correo con el que realizaste tu compra: será exactamente el mismo con el que ingresarás a nuestra plataforma exclusiva en Circle (desde web o app móvil).",
    "Prepara una libreta dedicada para los ejercicios previos en WhatsApp y los primeros encuentros de enero.",
  ];

  if (variant === "anual") {
    return {
      eyebrow: "Inscripción confirmada · Plan Anual Alma Presente",
      showAlmaPresenteMark: true,
      titlePrefix: "Bienvenido a tu año en Alma Presente,",
      fallbackTitle: "Bienvenido a tu año en Alma Presente",
      subtitle:
        "Tu lugar está confirmado por 12 meses, incluyendo tu Iniciación Akáshica en Vivo de enero. El acceso completo a nuestra plataforma exclusiva de comunidad y contenidos (Circle) se habilitará el 1 de enero de 2027.",
      whatsappTitle: "Tu primer paso hoy: únete a la comunidad de WhatsApp",
      whatsappDescription:
        "Mientras llega el 1 de enero, en este grupo iremos compartiendo ejercicios previos para ir calentando motores para la membresía y la iniciación, además de darte el aviso el día de la apertura.",
      whatsappCtaLabel: "UNIRME A LA COMUNIDAD DE WHATSAPP",
      whatsappUrl: apOnboarding.whatsappCommunityUrl,
      heroImageSrc: "/tamara/tamara9.jpg",
      heroImageAlt: "Tamara Ciriza, fundadora de Alma Presente y Akashic Records Community",
      heroImagePosition: "50% 18%",
      openingCardTitle: "Nuestra plataforma exclusiva (Circle)",
      openingCardDate: apOnboarding.circleAccessDateLabel,
      openingCardNote:
        "Allí vivirán tus encuentros, grabaciones y recursos. Tu acceso se habilitará automáticamente el 1 de enero con el mismo correo de tu compra, sin pagos adicionales ni otra cuenta.",
      timelineHeading: "Qué sucederá de aquí a enero",
      timelineIntro:
        "Tu compra ya está registrada de forma segura. Este es el recorrido simple y ordenado para vivir el inicio de tu año en comunidad:",
      milestones: [
        {
          stepNumber: "01",
          dateLabel: "Hoy",
          title: "Ejercicios previos en WhatsApp",
          description:
            "Ingresa ahora a la comunidad de WhatsApp de Alma Presente (donde iremos compartiendo ejercicios previos para calentar motores) y al grupo de tu Iniciación en Vivo.",
          surfaceClass: "bg-surface-page border-border-default",
        },
        {
          stepNumber: "02",
          dateLabel: "1 de enero de 2027",
          title: "Habilitación de nuestra plataforma exclusiva (Circle)",
          description:
            "Te enviaremos un correo oficial habilitando todos tus espacios de Membresía e Iniciación en Circle, nuestra plataforma privada accesible desde web o app móvil.",
          surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
        },
        {
          stepNumber: "03",
          dateLabel: "4 de enero de 2027",
          title: "Inicio oficial de Alma Presente",
          description:
            "Arranca el ritmo mensual: Update Akáshico privado, meditaciones semanales los jueves, workbook descargable y Círculo de Integración.",
          surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
        },
      ],
      annualBonus: {
        heading: "Tu bonus incluido: Iniciación Akáshica en Vivo",
        datesLine: "Sábados 16, 23 y 30 de enero de 2027 · 10:00 a 13:00 h (México) · Zoom",
        description:
          "Al elegir el Plan Anual tienes bonificada tu participación en las tres jornadas en vivo con Tamara. Súmate también al grupo exclusivo de Iniciación para recibir ejercicios previos, consignas y los enlaces de Zoom:",
        highlights: [
          "3 encuentros en vivo por Zoom con Tamara Ciriza y grabaciones en nuestra plataforma exclusiva (Circle).",
          "Manual digital El ABC Akáshico y bitácora de acompañamiento de 21 días.",
          "Meditaciones guiadas y Masterclass Era de Acuario disponibles desde el 1 de enero.",
        ],
        whatsappUrl: apOnboarding.iniciacionWhatsappCommunityUrl,
        whatsappCtaLabel: "UNIRME AL GRUPO DE INICIACIÓN",
        whatsappHelper:
          "Grupo exclusivo para ir calentando motores con ejercicios previos y recibir los enlaces de Zoom del 16, 23 y 30 de enero.",
      },
      checklistHeading: "Cuatro detalles prácticos para tu tranquilidad",
      checklistItems: baseChecklist,
      calendarHeading: "Agenda tus fechas clave",
      calendarIntro:
        "Bloquea desde hoy la apertura de nuestra plataforma exclusiva (Circle), el inicio oficial de Alma Presente y la primera jornada en vivo de tu Iniciación.",
      calendarEvents: [
        apOnboarding.calendarEvents.circleOpening,
        apOnboarding.calendarEvents.officialStart,
        apOnboarding.calendarEvents.annualInitiationDay1,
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
      subtitle:
        "Tu Membresía Trimestral está confirmada. El acceso completo a nuestra plataforma exclusiva de comunidad y contenidos (Circle) se habilitará el 1 de enero de 2027.",
      whatsappTitle: "Tu primer paso hoy: únete a la comunidad de WhatsApp",
      whatsappDescription:
        "Mientras llega el 1 de enero, en este grupo iremos compartiendo ejercicios previos para ir calentando motores para la membresía y te avisaremos en cuanto abramos la plataforma.",
      whatsappCtaLabel: "UNIRME A LA COMUNIDAD DE WHATSAPP",
      whatsappUrl: apOnboarding.whatsappCommunityUrl,
      heroImageSrc: "/tamara/tamara9.jpg",
      heroImageAlt: "Tamara Ciriza, fundadora de Alma Presente y Akashic Records Community",
      heroImagePosition: "50% 18%",
      openingCardTitle: "Nuestra plataforma exclusiva (Circle)",
      openingCardDate: apOnboarding.circleAccessDateLabel,
      openingCardNote:
        "Allí encontrarás tus encuentros, grabaciones y recursos. Tu acceso se habilitará automáticamente ese día con el mismo correo de tu compra.",
      timelineHeading: "Qué sucederá de aquí a enero",
      timelineIntro:
        "Tu lugar ya está asegurado. Estos son los tres momentos clave para vivir tus primeros meses en Alma Presente:",
      milestones: [
        {
          stepNumber: "01",
          dateLabel: "Hoy",
          title: "Ejercicios previos en WhatsApp",
          description:
            "Súmate a la comunidad de WhatsApp de Alma Presente, donde compartiremos ejercicios previos para calentar motores y el aviso directo el día de la apertura.",
          surfaceClass: "bg-surface-page border-border-default",
        },
        {
          stepNumber: "02",
          dateLabel: "1 de enero de 2027",
          title: "Habilitación de nuestra plataforma exclusiva (Circle)",
          description:
            "Se habilita tu acceso completo en Circle (web y app móvil), incluyendo el curso grabado de Iniciación a los Registros Akáshicos para recorrer a tu ritmo.",
          surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
        },
        {
          stepNumber: "03",
          dateLabel: "4 de enero de 2027",
          title: "Inicio oficial de la programación mensual",
          description:
            "Comienzan tus encuentros en vivo: Update Akáshico mensual, meditaciones semanales todos los jueves, workbooks y Círculos de Integración.",
          surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
        },
      ],
      checklistHeading: "Cuatro detalles prácticos para tu tranquilidad",
      checklistItems: baseChecklist,
      calendarHeading: "Agenda tus fechas clave",
      calendarIntro:
        "Reserva en tu calendario la apertura de nuestra plataforma exclusiva (Circle) y el inicio oficial de Alma Presente.",
      calendarEvents: [
        apOnboarding.calendarEvents.circleOpening,
        apOnboarding.calendarEvents.officialStart,
      ],
      closingQuote:
        "Qué alegría recibirte en esta nueva etapa. Este espacio existe para que puedas volver a ti cada mes con calma, claridad y compañía.",
      closingNote: "Tamara Ciriza, fundadora de Akashic Records Community",
    };
  }

  if (variant === "iniciacion") {
    return {
      eyebrow: "Inscripción confirmada · Iniciación Akáshica Enero 2027",
      showAlmaPresenteMark: false,
      titlePrefix: "Bienvenido a tu Iniciación Akáshica,",
      fallbackTitle: "Bienvenido a tu Iniciación Akáshica",
      subtitle:
        "Tu lugar para las tres jornadas en vivo de enero está confirmado. El acceso completo a nuestra plataforma exclusiva de formación y comunidad (Circle) se habilitará el 1 de enero de 2027.",
      whatsappTitle: "Tu primer paso hoy: únete al grupo de WhatsApp de Iniciación",
      whatsappDescription:
        "Mientras llega el 1 de enero, en este grupo iremos compartiendo ejercicios previos para ir calentando motores para la iniciación, además de los avisos de apertura y los enlaces de Zoom.",
      whatsappCtaLabel: "UNIRME AL GRUPO DE WHATSAPP",
      whatsappUrl: iniOnboarding.whatsappCommunityUrl,
      heroImageSrc: "/tamara/tamara10.jpg",
      heroImageAlt: "Tamara Ciriza guiando un encuentro de Iniciación Akáshica",
      heroImagePosition: "50% 22%",
      openingCardTitle: "Nuestra plataforma exclusiva (Circle)",
      openingCardDate: iniOnboarding.circleAccessDateLabel,
      openingCardNote:
        "Allí encontrarás tu manual El ABC Akáshico, meditaciones, grabaciones y enlaces de Zoom. Tu acceso se habilitará ese día con el mismo correo de tu compra.",
      timelineHeading: "Tu recorrido de preparación hacia enero",
      timelineIntro:
        "Todo está organizado paso a paso para que llegues con calma y preparación a nuestra primera jornada en vivo:",
      milestones: [
        {
          stepNumber: "01",
          dateLabel: "Hoy",
          title: "Ejercicios previos en WhatsApp",
          description:
            "Únete al grupo privado de Iniciación Akáshica para ir calentando motores con ejercicios previos y recibir todos los avisos antes de comenzar.",
          surfaceClass: "bg-surface-page border-border-default",
        },
        {
          stepNumber: "02",
          dateLabel: "1 de enero de 2027",
          title: "Habilitación de nuestra plataforma exclusiva (Circle)",
          description:
            "Se habilita tu espacio privado en Circle con el manual digital El ABC Akáshico, meditaciones preparatorias, bitácora y detalles de Zoom.",
          surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
        },
        {
          stepNumber: "03",
          dateLabel: "16, 23 y 30 de enero",
          title: "Tres sábados de formación en vivo",
          description:
            "Nos encontramos por Zoom de 10:00 a 13:30 h (horario de México). Si no puedes asistir a alguna jornada, la grabación queda disponible en nuestra plataforma exclusiva (Circle).",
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
          "Recuerda que cuentas con un crédito a favor de $150 USD si decides continuar en el Pase Anual de Alma Presente antes del 31 de enero de 2027.",
      },
      checklistHeading: "Cuatro detalles prácticos antes de empezar",
      checklistItems: baseChecklist,
      calendarHeading: "Agenda la apertura y tus encuentros en vivo",
      calendarIntro:
        "Guarda desde hoy en tu calendario la apertura de nuestra plataforma exclusiva (Circle) y las tres jornadas en vivo de enero.",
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
    subtitle:
      "Tu lugar en nuestra comunidad está confirmado. El acceso completo a nuestra plataforma exclusiva de comunidad y contenidos (Circle) se habilitará el 1 de enero de 2027.",
    whatsappTitle: "Tu primer paso hoy: únete a la comunidad de WhatsApp",
    whatsappDescription:
      "Mientras llega el 1 de enero, en este grupo iremos compartiendo ejercicios previos para ir calentando motores para la membresía y te avisaremos el día de la apertura.",
    whatsappCtaLabel: "UNIRME A LA COMUNIDAD DE WHATSAPP",
    whatsappUrl: apOnboarding.whatsappCommunityUrl,
    heroImageSrc: "/tamara/tamara9.jpg",
    heroImageAlt: "Tamara Ciriza, fundadora de Alma Presente y Akashic Records Community",
    heroImagePosition: "50% 18%",
    openingCardTitle: "Nuestra plataforma exclusiva (Circle)",
    openingCardDate: apOnboarding.circleAccessDateLabel,
    openingCardNote:
      "Allí vivirán tus encuentros, grabaciones y recursos. El 1 de enero recibirás el aviso oficial en el mismo correo de tu compra.",
    timelineHeading: "Qué sucederá de aquí a enero",
    timelineIntro:
      "Tu compra está confirmada. Estos son los tres momentos clave hasta comenzar el 2027 en comunidad:",
    milestones: [
      {
        stepNumber: "01",
        dateLabel: "Hoy",
        title: "Ejercicios previos en WhatsApp",
        description:
          "Únete hoy mismo a la comunidad privada de WhatsApp de Alma Presente para recibir ejercicios previos, calentar motores y estar al tanto de la apertura.",
        surfaceClass: "bg-surface-page border-border-default",
      },
      {
        stepNumber: "02",
        dateLabel: "1 de enero de 2027",
        title: "Habilitación de nuestra plataforma exclusiva (Circle)",
        description:
          "Se habilita tu acceso completo en Circle (web y app móvil) con todos tus espacios de comunidad, grabaciones y recursos.",
        surfaceClass: "bg-surface-tertiary/85 border-gold-400/35",
      },
      {
        stepNumber: "03",
        dateLabel: "4 de enero de 2027",
        title: "Inicio oficial de Alma Presente",
        description:
          "Comienza la programación mensual en vivo: Update Akáshico, meditaciones semanales, workbook mensual y Círculo de Integración.",
        surfaceClass: "bg-surface-lavender/80 border-plum-600/20",
      },
    ],
    checklistHeading: "Cuatro detalles prácticos para tu tranquilidad",
    checklistItems: baseChecklist,
    calendarHeading: "Agenda tus fechas clave",
    calendarIntro:
      "Reserva desde hoy en tu calendario la apertura de nuestra plataforma exclusiva (Circle) y el inicio oficial de la comunidad.",
    calendarEvents: [
      apOnboarding.calendarEvents.circleOpening,
      apOnboarding.calendarEvents.officialStart,
    ],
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
                className="w-full min-h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 hover:bg-[#d7963f] px-5 sm:px-6 py-3 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-plum-950 shadow-[0_10px_24px_rgba(148,101,51,0.24)] transition-all duration-200 active:scale-[0.98] text-center"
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
                  <span className="w-9 h-9 rounded-full bg-surface-lavender border border-plum-600/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Lock
                      className="w-4 h-4 text-plum-950"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-body text-xs font-semibold text-gold-700 mb-0.5">
                      {content.openingCardTitle}
                    </p>
                    <p className="font-display italic font-normal text-2xl sm:text-[1.75rem] leading-[1.16] text-plum-950 pb-1">
                      {content.openingCardDate}
                    </p>
                    <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed mt-1">
                      {content.openingCardNote}
                    </p>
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
                      Segundo acceso importante para enero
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

        {/* Pie de soporte dedicado */}
        <SupportFooter
          title="¿Tienes algún inconveniente con tu compra o necesitas cambiar tu correo?"
          subtitle={`Escríbenos directamente a ${siteConfig.contact.email} indicando el correo con el que realizaste tu compra y nuestro equipo te ayudará a resolverlo a la brevedad.`}
          email={siteConfig.contact.email}
          showCopyright={false}
          className="mt-14"
        />
      </div>
    </div>
  );
}
