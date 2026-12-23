import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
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
  readonly editionLabel: string;
  readonly includedInPlan: string;
  readonly datesLabel: string;
  readonly scheduleLabel: string;
  readonly modality: string;
  readonly additionalMaterials: string;
}

export interface AlmaPresenteOnboardingConfig {
  readonly whatsappCommunityUrl: string;
  readonly iniciacionWhatsappCommunityUrl: string;
  readonly circleUrl: string;
  readonly officialStartDateLabel: string;
  readonly metadata: {
    readonly general: PageMetadataInput;
    readonly annual: PageMetadataInput;
    readonly quarterly: PageMetadataInput;
  };
  readonly calendarEvents: {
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

const { membership, initiation, circleUrl } = SCHEDULE_CONFIG;
const firstSession = initiation.sessions[0];

export const almaPresenteConfig: AlmaPresentePageConfig = {
  slug: "/alma-presente",
  metadata: {
    title:
      "Alma Presente: Comunidad de Acompañamiento Personal y Espiritual | Akashic Records Community",
    absoluteTitle: true,
    description: `Membresía de acompañamiento personal y espiritual que integra Registros Akáshicos, astrología, meditación y herramientas terapéuticas. Inicio oficial de la programación mensual: ${membership.startDateLabel}.`,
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
    programStartDate: membership.startDateLabel,
    programStartIso: membership.startIsoMx,
    startDateLabel: membership.startDateLabel,
    datesBadge: membership.datesBadge,
  },
  campaign: {
    liveInitiation: {
      isAvailable: true,
      campaignName: `Edición ${initiation.editionLabel}`,
      editionLabel: initiation.editionLabel,
      includedInPlan: "Plan Anual",
      datesLabel: initiation.liveDatesLabel,
      scheduleLabel: initiation.scheduleLabel,
      modality: "a través de Zoom",
      additionalMaterials:
        "grabaciones de los encuentros y materiales de acompañamiento en Circle",
    },
  },
  onboarding: {
    whatsappCommunityUrl: ALMA_PRESENTE_WHATSAPP_COMMUNITY_URL,
    iniciacionWhatsappCommunityUrl:
      iniciacionConfig.onboarding.whatsappCommunityUrl,
    circleUrl,
    officialStartDateLabel: membership.startDateLabel,
    metadata: {
      general: {
        title: "Bienvenido a Alma Presente | Akashic Records Community",
        absoluteTitle: true,
        description: `Tu inscripción a la membresía Alma Presente está confirmada. Ya tienes acceso directo a Circle y a nuestra comunidad de WhatsApp; la programación mensual comienza el ${membership.startDateLabel}.`,
        path: "/thank-you/alma-presente",
        image: SHARED_THANK_YOU_IMAGE,
        noIndex: true,
      },
      annual: {
        title:
          "Bienvenido al Plan Anual de Alma Presente | Akashic Records Community",
        absoluteTitle: true,
        description: `Tu Plan Anual de Alma Presente con Iniciación Akáshica en Vivo (${initiation.liveDatesLabel}) está confirmado. Accede ahora mismo a Circle y a nuestras comunidades de WhatsApp.`,
        path: "/thank-you/alma-presente/anual",
        image: SHARED_THANK_YOU_IMAGE,
        noIndex: true,
      },
      quarterly: {
        title:
          "Bienvenido al Plan Trimestral de Alma Presente | Akashic Records Community",
        absoluteTitle: true,
        description: `Tu Membresía Trimestral de Alma Presente está confirmada. Ya tienes acceso directo a Circle y a nuestra comunidad de WhatsApp; la programación mensual comienza el ${membership.startDateLabel}.`,
        path: "/thank-you/alma-presente/trimestral",
        image: SHARED_THANK_YOU_IMAGE,
        noIndex: true,
      },
    },
    calendarEvents: {
      officialStart: buildCalendarEventLinks({
        id: `inicio-oficial-alma-presente-${membership.startDateIso.replaceAll("-", "")}`,
        badge: "Inicio de programación",
        title: `Inicio Oficial · Membresía Alma Presente ${SCHEDULE_CONFIG.year}`,
        description:
          "Comienza la programación mensual oficial de Alma Presente: Update Akáshico privado, meditaciones semanales en vivo, workbook mensual y Círculo de Integración.",
        dateLabel: membership.startDateFullLabel,
        timeLabel: "Todo el día · Agenda en Circle",
        location: "Circle y Zoom",
        startUtcCompact: membership.startUtcCompact,
        endUtcCompact: membership.endUtcCompact,
        startUtcIso: membership.startUtcIso,
        endUtcIso: membership.endUtcIso,
        downloadFilename: `inicio-alma-presente-${SCHEDULE_CONFIG.year}.ics`,
      }),
      annualInitiationDay1: buildCalendarEventLinks({
        id: `plan-anual-${firstSession.id}`,
        badge: "Bonus Plan Anual · En vivo",
        title: "Iniciación Akáshica en Vivo · Jornada 1 (Plan Anual)",
        description: `Primera de las tres jornadas en vivo bonificadas con tu Plan Anual de Alma Presente (${initiation.liveDatesShortLabel}). Enlace de Zoom en Circle y en el grupo de WhatsApp de Iniciación.`,
        dateLabel: firstSession.dateLabel,
        timeLabel: firstSession.timeLabel,
        location: "Zoom (enlace en Circle y WhatsApp de Iniciación)",
        startUtcCompact: firstSession.startUtcCompact,
        endUtcCompact: firstSession.endUtcCompact,
        startUtcIso: firstSession.startUtcIso,
        endUtcIso: firstSession.endUtcIso,
        downloadFilename: `plan-anual-iniciacion-jornada-1-${SCHEDULE_CONFIG.year}.ics`,
      }),
    },
  },
};

export default almaPresenteConfig;
