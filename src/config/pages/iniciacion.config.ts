import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";
import {
  buildCalendarEventLinks,
  type CalendarEventLinks,
} from "@/lib/calendar-links";

export interface IniciacionOnboardingConfig {
  readonly whatsappCommunityUrl: string;
  readonly circleAccessDateLabel: string;
  readonly liveDatesLabel: string;
  readonly liveScheduleLabel: string;
  readonly thankYouMetadata: PageMetadataInput;
  readonly calendarEvents: readonly CalendarEventLinks[];
}

export interface IniciacionPageConfig {
  readonly slug: string;
  readonly metadata: PageMetadataInput;
  readonly checkout: {
    readonly standaloneUrl: string;
    readonly annualPassUrl: string;
  };
  readonly whatsappUrl: string;
  readonly schedule: {
    readonly editionLabel: string;
    readonly datesBadge: string;
  };
  readonly onboarding: IniciacionOnboardingConfig;
}

const INICIACION_WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/Fzvzkpt4rGJLbLmzsZ239x";

export const iniciacionConfig: IniciacionPageConfig = {
  slug: "/iniciacion",
  metadata: {
    title: "Iniciación Akáshica: El Camino de Regreso a tu Alma | Akashic Records Community",
    absoluteTitle: true,
    description:
      "Formación guiada en vivo de tres semanas para aprender a abrir, leer y cerrar tus propios Registros Akáshicos con método, discernimiento y autonomía. Próxima edición: enero 2027.",
    path: "/iniciacion",
    image: {
      url: "/og/iniciacion-akashica.jpg",
      width: 1280,
      height: 720,
      alt: "Iniciación Akáshica: El Camino de Regreso a tu Alma - Akashic Records Community",
    },
  },
  checkout: {
    standaloneUrl:
      "https://akashic-records-community.circle.so/checkout/iniciacion-akashica",
    annualPassUrl:
      "https://akashic-records-community.circle.so/checkout/alma-presente",
  },
  whatsappUrl: buildWhatsAppUrl(
    "Hola, estoy viendo la página de Iniciación Akáshica y tengo una consulta antes de inscribirme."
  ),
  schedule: {
    editionLabel: "Enero 2027",
    datesBadge: "16, 23 y 30 de enero de 2027 · 10:00 a 13:30 h (horario de México)",
  },
  onboarding: {
    whatsappCommunityUrl: INICIACION_WHATSAPP_COMMUNITY_URL,
    circleAccessDateLabel: "1 de enero de 2027",
    liveDatesLabel: "16, 23 y 30 de enero de 2027",
    liveScheduleLabel: "10:00 a 13:30 h (horario de México)",
    thankYouMetadata: {
      title: "Bienvenido a tu Iniciación Akáshica | Akashic Records Community",
      absoluteTitle: true,
      description:
        "Tu lugar en la Iniciación Akáshica está confirmado. El acceso a Circle se habilita el 1 de enero de 2027; únete mientras tanto a la comunidad de WhatsApp.",
      path: "/thank-you/iniciacion",
      image: {
        url: "/og/iniciacion-akashica.jpg",
        width: 1280,
        height: 720,
        alt: "Iniciación Akáshica - Akashic Records Community",
      },
      noIndex: true,
    },
    calendarEvents: [
      buildCalendarEventLinks({
        id: "circle-apertura-iniciacion-20270101",
        badge: "Apertura de plataforma",
        title: "Apertura de nuestra plataforma exclusiva (Circle) · Iniciación Akáshica",
        description:
          "Hoy se habilita tu acceso completo en nuestra plataforma exclusiva (Circle) con los materiales preparatorios de la Iniciación Akáshica. Revisa tu correo electrónico oficial (hola@akashicrecordscommunity.com) y el grupo de WhatsApp.",
        dateLabel: "Viernes 1 de enero de 2027",
        timeLabel: "10:00 h (horario de México)",
        location: "Circle (web y app móvil)",
        startUtcCompact: "20270101T160000Z",
        endUtcCompact: "20270101T170000Z",
        startUtcIso: "2027-01-01T16:00:00Z",
        endUtcIso: "2027-01-01T17:00:00Z",
        downloadFilename: "apertura-circle-iniciacion-2027.ics",
      }),
      buildCalendarEventLinks({
        id: "iniciacion-jornada-1-20270116",
        badge: "Jornada 1 en vivo",
        title: "Iniciación Akáshica · Jornada 1: Recordar y Conectar",
        description:
          "Primer encuentro en vivo por Zoom con Tamara Ciriza. El enlace de acceso estará disponible en Circle y en la comunidad de WhatsApp de Iniciación.",
        dateLabel: "Sábado 16 de enero de 2027",
        timeLabel: "10:00 a 13:30 h (horario de México)",
        location: "Zoom (enlace en Circle y WhatsApp)",
        startUtcCompact: "20270116T160000Z",
        endUtcCompact: "20270116T193000Z",
        startUtcIso: "2027-01-16T16:00:00Z",
        endUtcIso: "2027-01-16T19:30:00Z",
        downloadFilename: "iniciacion-jornada-1-2027.ics",
      }),
      buildCalendarEventLinks({
        id: "iniciacion-jornada-2-20270123",
        badge: "Jornada 2 en vivo",
        title: "Iniciación Akáshica · Jornada 2: Escuchar y Calibrar",
        description:
          "Segundo encuentro en vivo por Zoom con Tamara Ciriza. Oración sagrada, canales de percepción y primera práctica guiada.",
        dateLabel: "Sábado 23 de enero de 2027",
        timeLabel: "10:00 a 13:30 h (horario de México)",
        location: "Zoom (enlace en Circle y WhatsApp)",
        startUtcCompact: "20270123T160000Z",
        endUtcCompact: "20270123T193000Z",
        startUtcIso: "2027-01-23T16:00:00Z",
        endUtcIso: "2027-01-23T19:30:00Z",
        downloadFilename: "iniciacion-jornada-2-2027.ics",
      }),
      buildCalendarEventLinks({
        id: "iniciacion-jornada-3-20270130",
        badge: "Jornada 3 en vivo",
        title: "Iniciación Akáshica · Jornada 3: Integrar y Sostener",
        description:
          "Tercer encuentro en vivo por Zoom con Tamara Ciriza. Práctica de lectura personal completa y Mapa de Práctica Espiritual.",
        dateLabel: "Sábado 30 de enero de 2027",
        timeLabel: "10:00 a 13:30 h (horario de México)",
        location: "Zoom (enlace en Circle y WhatsApp)",
        startUtcCompact: "20270130T160000Z",
        endUtcCompact: "20270130T193000Z",
        startUtcIso: "2027-01-30T16:00:00Z",
        endUtcIso: "2027-01-30T19:30:00Z",
        downloadFilename: "iniciacion-jornada-3-2027.ics",
      }),
    ],
  },
};

export default iniciacionConfig;
