import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";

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
}

export const almaPresenteConfig: AlmaPresentePageConfig = {
  slug: "/alma-presente",
  metadata: {
    title:
      "Alma Presente: Comunidad de Acompañamiento Personal y Espiritual | Akashic Records Community",
    absoluteTitle: true,
    description:
      "Membresía mensual de acompañamiento personal y espiritual que integra Registros Akáshicos, astrología, meditación y herramientas terapéuticas. Inicio oficial: 4 de enero de 2027.",
    path: "/alma-presente",
    image: {
      url: "/og/alma-presente.jpg",
      width: 1200,
      height: 630,
      alt: "Alma Presente: Comunidad de Acompañamiento Personal y Espiritual - Akashic Records Community",
    },
  },
  checkout: {
    quarterlyUrl: "https://pay.hotmart.com/F108579042F",
    annualUrl: "https://pay.hotmart.com/O108577936I?bid=1796657358885",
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
};

export default almaPresenteConfig;
