import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
import {
  buildCalendarEventLinks,
  type CalendarEventLinks,
} from "@/lib/calendar-links";

export interface IniciacionOnboardingConfig {
  readonly whatsappCommunityUrl: string;
  readonly circleUrl: string;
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

const { initiation, circleUrl } = SCHEDULE_CONFIG;

export const iniciacionConfig: IniciacionPageConfig = {
  slug: "/iniciacion",
  metadata: {
    title:
      "Iniciación Akáshica: El Camino de Regreso a tu Alma | Akashic Records Community",
    absoluteTitle: true,
    description: `Formación guiada en vivo de tres semanas para aprender a abrir, leer y cerrar tus propios Registros Akáshicos con método, discernimiento y autonomía. Próxima edición: ${initiation.editionLabel} (${initiation.liveDatesLabel}).`,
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
    editionLabel: initiation.editionLabel,
    datesBadge: initiation.datesBadge,
  },
  onboarding: {
    whatsappCommunityUrl: INICIACION_WHATSAPP_COMMUNITY_URL,
    circleUrl,
    liveDatesLabel: initiation.liveDatesLabel,
    liveScheduleLabel: initiation.scheduleLabel,
    thankYouMetadata: {
      title: "Bienvenido a tu Iniciación Akáshica | Akashic Records Community",
      absoluteTitle: true,
      description: `Tu lugar en la Iniciación Akáshica (${initiation.liveDatesLabel}) está confirmado. Ya tienes acceso directo a Circle y a nuestra comunidad de WhatsApp.`,
      path: "/thank-you/iniciacion",
      image: {
        url: "/og/iniciacion-akashica.jpg",
        width: 1280,
        height: 720,
        alt: "Iniciación Akáshica - Akashic Records Community",
      },
      noIndex: true,
    },
    calendarEvents: initiation.sessions.map((session, idx) =>
      buildCalendarEventLinks({
        id: session.id,
        badge: `Jornada ${idx + 1} en vivo`,
        title: `Iniciación Akáshica · ${session.title}`,
        description: session.calendarDescription,
        dateLabel: session.dateLabel,
        timeLabel: session.timeLabel,
        location: "Zoom (enlace en Circle y WhatsApp)",
        startUtcCompact: session.startUtcCompact,
        endUtcCompact: session.endUtcCompact,
        startUtcIso: session.startUtcIso,
        endUtcIso: session.endUtcIso,
        downloadFilename: session.downloadFilename,
      })
    ),
  },
};

export default iniciacionConfig;
