import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";

/**
 * Feature flag controlling the seasonal "Ritual de Umbral 2026-2027" module
 * and seasonal header subtitle.
 *
 * Set to `false` in February 2027 to turn `/tu-espacio-de-preparacion`
 * into a permanent evergreen onboarding portal without editing any components.
 */
export const SHOW_SEASONAL_UMBRAL = true;

export type ResourceKind = "pdf" | "video";

export interface OnboardingStepItem {
  readonly stepNumber: string;
  readonly icon: "calendar" | "shield" | "coffee" | "palette" | "video" | "pen";
  readonly title: string;
  readonly description: string;
}

export interface PortalSecondaryPdfLink {
  readonly label: string;
  readonly url: string;
  readonly downloadFileName?: string;
}

export interface PortalResourceItem {
  readonly id: string;
  readonly kind: ResourceKind;
  readonly formatBadge: string;
  readonly durationOrPages: string;
  readonly thumbnailSrc: string;
  readonly title: string;
  readonly usageGuide: string;
  readonly ctaLabel: string;
  readonly targetUrl: string;
  readonly downloadFileName?: string;
  readonly secondaryPdf?: PortalSecondaryPdfLink;
}

export interface HeaderTimelineStep {
  readonly step: string;
  readonly label: string;
  readonly detail: string;
}

export interface RitualMoment {
  readonly id: string;
  readonly momentNumber: string;
  readonly label: string;
  readonly title: string;
  readonly timing: string;
  readonly contextSubtitle: string;
  readonly layout: "two-col" | "centered";
  readonly resources: readonly PortalResourceItem[];
}

export interface ZoomAccessLabels {
  readonly imageAlt: string;
  readonly metaBadges: readonly [string, string, string];
  readonly copyLinkLabel: string;
  readonly copiedLinkLabel: string;
  readonly meetingIdLabel: string;
  readonly passcodeLabel: string;
}

export interface ChecklistLabels {
  readonly progressLabel: string;
  readonly ofLabel: string;
  readonly readyLabel: string;
  readonly imageAlt: string;
  readonly storageKey: string;
}

export interface ResourceCardLabels {
  readonly doneLabel: string;
  readonly markDoneLabel: string;
  readonly storageKey: string;
}

export interface LecturasPreparacionUiLabels {
  readonly zoom?: ZoomAccessLabels;
  readonly checklist?: ChecklistLabels;
  readonly resourceCard?: ResourceCardLabels;
}

export interface LecturasPreparacionConfig {
  readonly showSeasonalUmbral: boolean;
  readonly showFirstTimeReading?: boolean;
  readonly metadata: PageMetadataInput;
  readonly uiLabels?: LecturasPreparacionUiLabels;
  readonly header: {
    readonly badgeText: string;
    readonly title: string;
    readonly subtitleSeasonal: string;
    readonly subtitleEvergreen: string;
    readonly bookmarkNotice: string;
    readonly timelineSteps: readonly HeaderTimelineStep[];
  };
  readonly zoomCard: {
    readonly kicker: string;
    readonly title: string;
    readonly description: string;
    readonly ctaLabel: string;
    readonly ctaUrl: string;
    readonly meetingId: string;
    readonly passcode: string;
    readonly microCopy: string;
  };
  readonly onboarding: {
    readonly eyebrow: string;
    readonly title: string;
    readonly intro: string;
    readonly steps: readonly OnboardingStepItem[];
  };
  readonly firstTimeReading: {
    readonly badge: string;
    readonly title: string;
    readonly description: string;
    readonly ctaLabel: string;
    readonly videoUrl: string;
    readonly thumbnailSrc: string;
    readonly audioTip?: string;
  };
  readonly umbralJourney: {
    readonly sectionKicker: string;
    readonly sectionTitle: string;
    readonly introProse: string;
    readonly audioTip?: {
      readonly title: string;
      readonly description: string;
    };
    readonly moments: readonly RitualMoment[];
    readonly closingQuote: string;
  };
  readonly supportFooter: {
    readonly kicker: string;
    readonly supportTitle: string;
    readonly supportDescription: string;
    readonly whatsappButtonLabel: string;
    readonly whatsappUrl: string;
  };
}

export const DEFAULT_ZOOM_URL =
  process.env.NEXT_PUBLIC_LECTURAS_ZOOM_URL ||
  "https://us02web.zoom.us/j/89378871904?pwd=a0czd1dYRmxUZjFBeUNwYm9UM2QrUT09";

export const lecturasPreparacionConfig: LecturasPreparacionConfig = {
  showSeasonalUmbral: SHOW_SEASONAL_UMBRAL,
  metadata: {
    title: "Tu Espacio de Preparación · Lecturas Akáshicas 1 a 1",
    absoluteTitle: true,
    description:
      "Espacio privado de preparación, acceso a la sala de Zoom y recursos previos para tu Lectura de Registros Akáshicos 1 a 1 con Tamara Ciriza.",
    path: "/tu-espacio-de-preparacion",
    noIndex: true,
  },
  header: {
    badgeText: "RESERVA CONFIRMADA · TU ESPACIO DE PREPARACIÓN",
    title: "Tu lugar está guardado. Aquí comienza tu preparación.",
    subtitleSeasonal:
      "Gracias por tu confianza. Mientras llega el día de nuestro encuentro en vivo, diseñamos este espacio íntimo para que vuelvas a él cada vez que necesites aquietarte y preparar tu corazón.",
    subtitleEvergreen:
      "Gracias por tu confianza. Mientras llega la fecha de nuestro encuentro en vivo, diseñamos esta página para que puedas volver a ella todas las veces que necesites.",
    bookmarkNotice:
      "Guarda este enlace en tus favoritos o deja fijado nuestro chat de WhatsApp para tener siempre a mano el acceso a Zoom y tu recorrido previo.",
    timelineSteps: [
      {
        step: "01",
        label: "Hoy · Reserva guardada",
        detail: "Guarda el enlace de Zoom en tu calendario y comienza tu Kit de Umbral.",
      },
      {
        step: "02",
        label: "Semanas previas",
        detail: "Completa el Workbook, escucha la meditación y prepara tus 4 preguntas.",
      },
      {
        step: "03",
        label: "Día del encuentro",
        detail: "Conéctate 5 minutos antes a la sala privada con espacio tranquilo y agua.",
      },
    ],
  },
  zoomCard: {
    kicker: "SALA DE ENCUENTRO EN VIVO",
    title: "Tu acceso a la sesión",
    description:
      "El día y horario que coordinamos por WhatsApp nos conectamos a través de este enlace:",
    ctaLabel: "Entrar a la Sala de Zoom",
    ctaUrl: DEFAULT_ZOOM_URL,
    meetingId: "893 7887 1904",
    passcode: "827734",
    microCopy: "Verifica tu audio e internet antes de ingresar.",
  },
  onboarding: {
    eyebrow: "GUÍA DE PREPARACIÓN",
    title: "¿Cómo prepararte para tu lectura?",
    intro:
      "Lo que vamos a hacer es un encuentro sagrado con tu alma, por eso te animo a darle su lugar.",
    steps: [
      {
        stepNumber: "01",
        icon: "calendar",
        title: "Haz espacio",
        description:
          "En tu agenda despeja el tiempo de tu sesión (3–4 horas en Sesión de Claridad o 6 horas en Camino del Alma) y deja media hora antes y media hora después. Si puedes, después de la sesión ten espacio para ti… mucho mejor para integrar tu proceso.",
      },
      {
        stepNumber: "02",
        icon: "shield",
        title: "Privacidad y buen internet",
        description:
          "Prepara un lugar ameno, limpio y ordenado donde nadie te interrumpa para poder estar en calma durante todo el encuentro.",
      },
      {
        stepNumber: "03",
        icon: "coffee",
        title: "Prepara té, café, snacks (¡o incluso comida!)",
        description:
          "Si realizas el recorrido largo tendrás alrededor de 2 horas libres entre medio, y este trabajo puede dar hambre. Ten agua y algo rico a mano.",
      },
      {
        stepNumber: "04",
        icon: "palette",
        title: "Prepara actividades que te hagan bien",
        description:
          "Puedes pintar, meditar, leer, escribir o escuchar música en la pausa o al cerrar. En lo posible, te recomiendo no trabajar ni ver redes sociales.",
      },
      {
        stepNumber: "05",
        icon: "video",
        title: "Prepara un dispositivo para grabar",
        description:
          "O espacio libre en tu computadora para grabar nuestro encuentro en Zoom. Si no puedes, yo lo puedo hacer por ti (aunque considera que a veces puede haber fallos técnicos).",
      },
      {
        stepNumber: "06",
        icon: "pen",
        title: "Date espacio para preparar 4 temas o preguntas",
        description:
          "Que sean importantes para ti. Pueden ser temas generales o preguntas particulares… Lo más importante es que sean presentes y vivos en ti.",
      },
    ],
  },
  firstTimeReading: {
    badge: "ANTES DE TU SESIÓN",
    title: "¿Es tu primera lectura?",
    description:
      "Si nunca hiciste una lectura antes y quieres llegar con tranquilidad sabiendo exactamente cómo se vive este encuentro, te recomiendo mirar este video antes de nuestra sesión.",
    ctaLabel: "Ver video en YouTube",
    videoUrl: "https://youtu.be/QMrWsmF3Kaw",
    thumbnailSrc: "/preparacion/miniatura-tu-primera-lectura.webp",
  },
  umbralJourney: {
    sectionKicker: "KIT DE PREPARACIÓN · UMBRAL 2026–2027",
    sectionTitle:
      "Tu Kit de Umbral: cómo aprovechar estas semanas hasta tu lectura",
    introProse:
      "Estás atravesando un momento especial: el umbral entre un año que termina y uno que recién empieza. Para que estas semanas previas a tu sesión no sean una espera pasiva —ni se conviertan en una lista de tareas abrumadora—, ordenamos estos cuatro recursos en tres momentos simples. Ve a tu ritmo:",
    moments: [
      {
        id: "momento-1-cierre",
        momentNumber: "01",
        label: "Momento I",
        title: "Habitar el cierre",
        timing: "Primer paso · Al confirmar tu sesión",
        contextSubtitle:
          "Antes de proyectar lo nuevo, hace falta darle un cierre honesto al ciclo que estás dejando atrás para llegar liviana a tu lectura.",
        layout: "centered",
        resources: [
          {
            id: "workbook-cierre-2026",
            kind: "pdf",
            formatBadge: "PDF INTERACTIVO",
            durationOrPages: "Guía práctica de cierre",
            thumbnailSrc: "/preparacion/workbook-hojas-mockup.jpg",
            title: "Workbook de Integración y Cierre",
            usageGuide:
              "Elige una tarde tranquila, sírvete algo caliente y responde estas consignas por escrito. Te ayudará a pasar en limpio tus aprendizajes y definir qué quieres soltar antes de abrir tu nuevo ciclo.",
            ctaLabel: "Descargar Workbook de Cierre",
            targetUrl: "/lead-magnets/WORKBOOK%202026-2027.pdf",
            downloadFileName: "Workbook-Entre-Dos-Ciclos-2026-2027.pdf",
          },
        ],
      },
      {
        id: "momento-2-silencio",
        momentNumber: "02",
        label: "Momento II",
        title: "Decantar y escuchar",
        timing: "Segundo paso · Días previos al encuentro",
        contextSubtitle:
          "Una vez que bajaste tus ideas al papel, es momento de salir de la cabeza y asentar lo que se movió en el cuerpo.",
        layout: "centered",
        resources: [
          {
            id: "meditacion-integracion",
            kind: "video",
            formatBadge: "VIDEO YOUTUBE",
            durationOrPages: "Meditación guiada",
            thumbnailSrc: "/preparacion/miniatura-meditacion-guiada-2027.jpg",
            title: "Meditación de Integración",
            usageGuide:
              "Hazla después de completar el Workbook, o en cualquier tarde en que sientas ruido mental (y vuelve a escucharla la noche previa a tu lectura). Es tu ancla para aquietar la mente y abrir la escucha interna.",
            ctaLabel: "Ver Meditación en YouTube",
            targetUrl: "https://youtu.be/zeu8YJvVYHo",
          },
        ],
      },
      {
        id: "momento-3-vision-2027",
        momentNumber: "03",
        label: "Momento III",
        title: "Sintonizar con el 2027",
        timing: "Tercer paso · Antes de escribir tus preguntas",
        contextSubtitle:
          "Con el cierre hecho y la mente más serena, ya puedes mirar hacia adelante y descubrir qué preguntas reales quieres traer a tu lectura.",
        layout: "two-col",
        resources: [
          {
            id: "guia-transitos-2027",
            kind: "video",
            formatBadge: "VIDEO YOUTUBE",
            durationOrPages: "Mapa energético 2027",
            thumbnailSrc: "/preparacion/miniatura-guia-de-transitos-astrologicos-2027.png",
            title: "Guía de Tránsitos del 2027",
            usageGuide:
              "Te muestra el mapa general del clima energético y astrológico del próximo año, para que puedas ubicar dónde estás parada antes de nuestro encuentro.",
            ctaLabel: "Ver Guía de Tránsitos 2027",
            targetUrl: "https://youtu.be/7N9pWx7U2dA",
          },
          {
            id: "mensaje-guias-2027",
            kind: "video",
            formatBadge: "VIDEO YOUTUBE",
            durationOrPages: "Canalización 2027",
            thumbnailSrc: "/preparacion/miniatura-mensaje-de-los-guias-2027.png",
            title: "Mensaje Canalizado de los Guías para el 2027",
            usageGuide:
              "Míralo como último paso antes de escribir tus preguntas para la sesión. Presta atención a qué frase, imagen o sensación te resuena más: suele ser una pista directa de lo que tu alma quiere conversar en tu lectura.",
            ctaLabel: "Ver Mensaje de los Guías",
            targetUrl: "https://youtu.be/TEyRMSPoz3E",
          },
        ],
      },
    ],
    closingQuote:
      "«Al terminar estos tres momentos, toma tu libreta y anota las 2 o 3 preguntas que te nacieron con más fuerza. Eso es exactamente lo que traeremos a nuestra sesión en vivo.»",
  },
  supportFooter: {
    kicker: "COORDINACIÓN Y CAMBIOS DE HORARIO",
    supportTitle:
      "¿Necesitas reprogramar, avisar una demora o coordinar algún detalle?",
    supportDescription:
      "Sabemos que pueden surgir imprevistos. Si necesitas cambiar tu horario o cancelar tu sesión, te pedimos por favor escribirnos por WhatsApp con anticipación (idealmente 24 horas antes) para acompañarte y reacomodar tu lugar con calma.",
    whatsappButtonLabel: "Escribir al WhatsApp de soporte",
    whatsappUrl: buildWhatsAppUrl(
      "Hola, tengo una consulta sobre el horario de mi lectura 1 a 1"
    ),
  },
};
