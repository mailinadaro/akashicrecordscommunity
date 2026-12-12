import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import {
  buildCalendarEventLinks,
  type CalendarEventLinks,
} from "@/lib/calendar-links";

/**
 * Variables centralizadas de la campaña vigente para la Iniciación Akáshica en Vivo.
 * Cambiar `isAvailable` a `false` adapta automáticamente las Preguntas Frecuentes
 * sin dejar fechas vencidas ni prometer ediciones futuras no confirmadas.
 */
export interface LiveInitiationCampaignConfig {
  readonly isAvailable: boolean;
  readonly campaignName: string;
  readonly includedInPlan: string;
  readonly datesLabel: string;
  readonly scheduleLabel: string;
  readonly modality: string;
  readonly additionalMaterials: string;
}

export interface AlmaPresenteOnboardingConfig {
  readonly whatsappCommunityUrl: string;
  readonly iniciacionWhatsappCommunityUrl: string;
  readonly circleAccessDateLabel: string;
  readonly officialStartDateLabel: string;
  readonly metadata: {
    readonly general: PageMetadataInput;
    readonly annual: PageMetadataInput;
    readonly quarterly: PageMetadataInput;
  };
  readonly calendarEvents: {
    readonly circleOpening: CalendarEventLinks;
    readonly officialStart: CalendarEventLinks;
    readonly annualInitiationDay1: CalendarEventLinks;
  };
}

export interface AlmaPresentePageConfig {
  readonly slug: string;
  readonly metadata: PageMetadataInput;
  readonly checkout: {
    readonly quarterlyUrl: string;
    readonly annualUrl: string;
  };
  readonly whatsappUrl: string;
  readonly schedule: {
    readonly programStartDate: string;
    readonly programStartIso: string;
    readonly startDateLabel: string;
    readonly datesBadge: string;
  };
  readonly campaign: {
    readonly liveInitiation: LiveInitiationCampaignConfig;
  };
  readonly onboarding: AlmaPresenteOnboardingConfig;
}

const ALMA_PRESENTE_WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/GarAoYBy9sD5CtlyKZP4ib";

const SHARED_THANK_YOU_IMAGE = {
  url: "/og/almaPresente.jpg",
  width: 1280,
  height: 720,
  alt: "Alma Presente - Akashic Records Community",
} as const;

export const almaPresenteConfig: AlmaPresentePageConfig = {
  slug: "/alma-presente",
  metadata: {
    title:
      "Alma Presente: Comunidad de Acompañamiento Personal y Espiritual | Akashic Records Community",
    absoluteTitle: true,
    description:
      "Membresía de acompañamiento personal y espiritual que integra Registros Akáshicos, astrología, meditación y herramientas terapéuticas. Inicio oficial: 4 de enero de 2027.",
    path: "/alma-presente",
    image: {
      url: "/og/almaPresente.jpg",
      width: 1280,
      height: 720,
      alt: "Alma Presente: Comunidad de Acompañamiento Personal y Espiritual - Akashic Records Community",
    },
  },
  checkout: {
    quarterlyUrl:
      "https://akashic-records-community.circle.so/checkout/membresia-trimestral",
    annualUrl:
      "https://akashic-records-community.circle.so/checkout/alma-presente",
  },
  whatsappUrl: buildWhatsAppUrl(
    "Hola, estoy viendo la página de Alma Presente y tengo una consulta sobre los planes."
  ),
  schedule: {
    programStartDate: "4 de enero de 2027",
    programStartIso: "2027-01-04T00:00:00-06:00",
    startDateLabel: "4 de enero de 2027",
    datesBadge: "Preventa 2027 · Inicio oficial: 4 de enero de 2027 · Zoom y Circle",
  },
  campaign: {
    liveInitiation: {
      isAvailable: true,
      campaignName: "Preventa 2027",
      includedInPlan: "Plan Anual",
      datesLabel: "16, 23 y 30 de enero de 2027",
      scheduleLabel: "10:00 a 13:00 h (horario de México)",
      modality: "a través de Zoom",
      additionalMaterials:
        "grabaciones de los encuentros y materiales de acompañamiento en Circle",
    },
  },
  onboarding: {
    whatsappCommunityUrl: ALMA_PRESENTE_WHATSAPP_COMMUNITY_URL,
    iniciacionWhatsappCommunityUrl:
      iniciacionConfig.onboarding.whatsappCommunityUrl,
    circleAccessDateLabel: "1 de enero de 2027",
    officialStartDateLabel: "4 de enero de 2027",
    metadata: {
      general: {
        title: "Bienvenido a Alma Presente | Akashic Records Community",
        absoluteTitle: true,
        description:
          "Tu inscripción a la membresía Alma Presente está confirmada. El acceso a Circle se habilita el 1 de enero de 2027; únete mientras tanto a la comunidad de WhatsApp.",
        path: "/thank-you/alma-presente",
        image: SHARED_THANK_YOU_IMAGE,
        noIndex: true,
      },
      annual: {
        title:
          "Bienvenido al Plan Anual de Alma Presente | Akashic Records Community",
        absoluteTitle: true,
        description:
          "Tu Plan Anual de Alma Presente con Iniciación Akáshica en Vivo está confirmado. El acceso a Circle se habilita el 1 de enero de 2027; únete ahora a nuestras comunidades de WhatsApp.",
        path: "/thank-you/alma-presente/anual",
        image: SHARED_THANK_YOU_IMAGE,
        noIndex: true,
      },
      quarterly: {
        title:
          "Bienvenido al Plan Trimestral de Alma Presente | Akashic Records Community",
        absoluteTitle: true,
        description:
          "Tu Membresía Trimestral de Alma Presente está confirmada. El acceso a Circle se habilita el 1 de enero de 2027; únete mientras tanto a la comunidad de WhatsApp.",
        path: "/thank-you/alma-presente/trimestral",
        image: SHARED_THANK_YOU_IMAGE,
        noIndex: true,
      },
    },
    calendarEvents: {
      circleOpening: buildCalendarEventLinks({
        id: "circle-apertura-alma-presente-20270101",
        badge: "Apertura de plataforma",
        title: "Apertura de nuestra plataforma exclusiva (Circle) · Alma Presente",
        description:
          "Hoy se habilita tu acceso completo a nuestra plataforma exclusiva de comunidad y contenidos en Circle. Revisa tu bandeja de entrada (remitente oficial: hola@akashicrecordscommunity.com) y la comunidad de WhatsApp.",
        dateLabel: "Viernes 1 de enero de 2027",
        timeLabel: "10:00 h (horario de México)",
        location: "Circle (web y app móvil)",
        startUtcCompact: "20270101T160000Z",
        endUtcCompact: "20270101T170000Z",
        startUtcIso: "2027-01-01T16:00:00Z",
        endUtcIso: "2027-01-01T17:00:00Z",
        downloadFilename: "apertura-circle-alma-presente-2027.ics",
      }),
      officialStart: buildCalendarEventLinks({
        id: "inicio-oficial-alma-presente-20270104",
        badge: "Inicio de programación",
        title: "Inicio Oficial · Membresía Alma Presente 2027",
        description:
          "Comienza la programación mensual de Alma Presente: Update Akáshico privado, meditaciones semanales en vivo, workbook mensual y Círculo de Integración.",
        dateLabel: "Lunes 4 de enero de 2027",
        timeLabel: "Todo el día · Agenda en Circle",
        location: "Circle y Zoom",
        startUtcCompact: "20270104T160000Z",
        endUtcCompact: "20270104T170000Z",
        startUtcIso: "2027-01-04T16:00:00Z",
        endUtcIso: "2027-01-04T17:00:00Z",
        downloadFilename: "inicio-alma-presente-2027.ics",
      }),
      annualInitiationDay1: buildCalendarEventLinks({
        id: "plan-anual-iniciacion-jornada-1-20270116",
        badge: "Bonus Plan Anual · En vivo",
        title: "Iniciación Akáshica en Vivo · Jornada 1 (Plan Anual)",
        description:
          "Primera de las tres jornadas en vivo bonificadas con tu Plan Anual de Alma Presente (16, 23 y 30 de enero). Enlace de Zoom en Circle y en el grupo de WhatsApp de Iniciación.",
        dateLabel: "Sábado 16 de enero de 2027",
        timeLabel: "10:00 a 13:00 h (horario de México)",
        location: "Zoom (enlace en Circle y WhatsApp de Iniciación)",
        startUtcCompact: "20270116T160000Z",
        endUtcCompact: "20270116T190000Z",
        startUtcIso: "2027-01-16T16:00:00Z",
        endUtcIso: "2027-01-16T19:00:00Z",
        downloadFilename: "plan-anual-iniciacion-jornada-1-2027.ics",
      }),
    },
  },
};

export default almaPresenteConfig;
