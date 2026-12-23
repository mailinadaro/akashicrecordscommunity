import type { PageMetadataInput } from "@/lib/seo/metadata";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
import type { InitiationBridgeConfig } from "@/components/sections/thank-you/common/InitiationBridgeCard";

export interface CalendarioCurrentEdition {
  readonly monthLabel: string;
  readonly editionBadge: string;
  readonly pageCount: number;
  readonly filePath: string;
  readonly downloadFileName: string;
  readonly fileFormatSummary: string;
  readonly previewCoverSrc: string;
  readonly previewCoverAlt: string;
  readonly previewInsideSrc: string;
  readonly previewInsideAlt: string;
}

export interface CalendarioHighlightItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly engravingSrc: string;
  readonly engravingAlt: string;
}

export interface CalendarioMembershipPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imagePosition?: string;
}

export interface CalendarioLeadMagnetConfig {
  readonly kit: {
    readonly origenCaptacion: string;
    readonly formName: string;
    readonly defaultFormId: string;
    readonly tagName: string;
    readonly defaultTagId: string;
  };
  readonly thankYouPath: string;
  readonly currentEdition: CalendarioCurrentEdition;
  readonly metadata: PageMetadataInput;
  readonly hero: {
    readonly title: string;
    readonly subtitle: string;
  };
  readonly form: {
    readonly nameLabel: string;
    readonly namePlaceholder: string;
    readonly emailLabel: string;
    readonly emailPlaceholder: string;
    readonly submitLabel: string;
    readonly submittingLabel: string;
    readonly redirectingLabel: string;
    readonly footnote: string;
  };
  readonly highlights: {
    readonly heading: string;
    readonly intro: string;
    readonly items: readonly CalendarioHighlightItem[];
  };
  readonly authorNote: {
    readonly heading: string;
    readonly quote: string;
    readonly body: string;
    readonly authorName: string;
    readonly authorRole: string;
    readonly portraitSrc: string;
    readonly portraitAlt: string;
  };
  readonly closingCta: {
    readonly heading: string;
    readonly body: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
  };
  readonly thankYou: {
    readonly metadata: PageMetadataInput;
    readonly confirmation: {
      readonly eyebrow: string;
      readonly personalizedTitlePrefix: string;
      readonly fallbackTitle: string;
      readonly subtitle: string;
      readonly inboxNotePrefix: string;
      readonly inboxReminder: string;
      readonly downloadButtonLabel: string;
      readonly directAccessNote: string;
    };
    readonly membershipBridge: {
      readonly logoSrc: string;
      readonly logoAlt: string;
      readonly logoWidth: number;
      readonly logoHeight: number;
      readonly heading: string;
      readonly intro: string;
      readonly pillars: readonly CalendarioMembershipPillar[];
      readonly ctaLabel: string;
      readonly ctaHref: string;
    };
    readonly initiationBridge: InitiationBridgeConfig;
    readonly support: {
      readonly title: string;
      readonly subtitle: string;
    };
  };
}

/**
 * Evergreen configuration for the Monthly Transits Calendar funnel.
 *
 * Monthly update checklist (less than 1 minute):
 * 1. Replace `public/lead-magnets/calendario-transitos-actual.pdf`
 * 2. Optionally update `calendario-preview-portada.jpg` and `calendario-preview-mapa.jpg`
 * 3. Update ONLY `currentEdition` fields below (`monthLabel`, `editionBadge`, `pageCount`, `downloadFileName`)
 */
export const calendarioLeadMagnetConfig: CalendarioLeadMagnetConfig = {
  kit: {
    origenCaptacion: "lead-magnet-calendario",
    formName: "Lead Magnet · Calendario Mensual",
    defaultFormId: "10313811",
    tagName: "LEAD_MAGNET_CALENDARIO",
    defaultTagId: "27192514",
  },
  thankYouPath: "/thank-you/calendario",
  currentEdition: {
    monthLabel: "Diciembre 2026",
    editionBadge: "Edición vigente · Diciembre 2026",
    pageCount: 10,
    filePath: "/lead-magnets/calendario-transitos-actual.pdf",
    downloadFileName: "Calendario-Transitos-Diciembre-2026-Akashic.pdf",
    fileFormatSummary: "PDF A4 · 10 páginas · Listo para imprimir",
    previewCoverSrc: "/lead-magnets/calendario-preview-portada.jpg",
    previewCoverAlt:
      "Portada del Calendario de Tránsitos Mensual de Akashic Records Community",
    previewInsideSrc: "/lead-magnets/calendario-preview-mapa.jpg",
    previewInsideAlt:
      "Vista interior del mapa del cielo mensual con fechas y tránsitos clave",
  },
  metadata: {
    title: "Calendario de Tránsitos Mensual Gratis",
    description:
      "Descarga gratis el Calendario de Tránsitos del mes en formato PDF imprimible: mapa del cielo, clima energético, poemas y ejercicios de integración por Tamara Ciriza.",
    path: "/lead-magnet/calendario",
    image: {
      url: "/lead-magnets/calendario-preview-portada.jpg",
      width: 900,
      height: 1273,
      alt: "Calendario de Tránsitos Mensual de Akashic Records Community",
    },
  },
  hero: {
    title: "Tu Calendario de Tránsitos del mes",
    subtitle:
      "Recibe cada mes los tránsitos clave del cielo, poemas y ejercicios de integración en un PDF imprimible.",
  },
  form: {
    nameLabel: "Tu nombre",
    namePlaceholder: "Escribe tu nombre",
    emailLabel: "Tu mejor correo electrónico",
    emailPlaceholder: "ejemplo@correo.com",
    submitLabel: "Recibir el calendario gratis",
    submittingLabel: "Preparando tu descarga...",
    redirectingLabel: "Abriendo tu calendario...",
    footnote:
      "Descarga inmediata al enviar y copia de respaldo directo a tu bandeja de entrada. Cero spam.",
  },
  highlights: {
    heading: "Qué incluye cada edición mensual",
    intro:
      "Una guía breve, clara e imprimible pensada para acompañarte durante todo el mes sin ruido ni sobrecarga.",
    items: [
      {
        id: "mapa-del-cielo",
        title: "Mapa del cielo del mes",
        description:
          "Vista mensual completa con las fechas clave, lunaciones y portales señalados para ubicarte de un vistazo.",
        engravingSrc: "/grabados antiguos/vector astrolabio.png",
        engravingAlt: "Grabado antiguo de astrolabio",
      },
      {
        id: "transitos-y-clima",
        title: "Tránsitos y clima energético",
        description:
          "Lectura serena de cada movimiento importante del mes y cómo llevar esa energía a tus decisiones cotidianas.",
        engravingSrc: "/grabados antiguos/vector papiro.png",
        engravingAlt: "Grabado antiguo de papiro y manuscrito",
      },
      {
        id: "poemas-y-ejercicios",
        title: "Poemas y ejercicios imprimibles",
        description:
          "Preguntas de escritura, oraciones y consignas de pausa para bajar lo que se mueve en el cielo al papel.",
        engravingSrc: "/grabados antiguos/vector mano y pluma.png",
        engravingAlt: "Grabado antiguo de mano escribiendo con pluma",
      },
    ],
  },
  authorNote: {
    heading: "Una pausa mensual para habitar tu propio ritmo",
    quote:
      "El cielo no manda ni predice: ofrece un espejo sereno para escucharte con más honestidad.",
    body: "Cada mes actualizamos esta guía con el pulso energético vigente para que puedas imprimirla, tenerla cerca de tu cuaderno y volver a ella cada vez que necesites claridad.",
    authorName: "Tamara Ciriza",
    authorRole: "Fundadora de Akashic Records Community",
    portraitSrc: "/tamara/tamara_cutout_adapted.png",
    portraitAlt: "Retrato de Tamara Ciriza, fundadora de Akashic Records Community",
  },
  closingCta: {
    heading: "Descarga hoy la edición vigente",
    body: "Deja tu nombre y correo para acceder al PDF ahora mismo y recibir también la copia en tu bandeja de entrada.",
    ctaLabel: "Recibir el calendario gratis",
    ctaHref: "#descargar",
  },
  thankYou: {
    metadata: {
      title: "Tu Calendario de Tránsitos está listo",
      description:
        "Descarga ahora el Calendario de Tránsitos Mensual de Akashic Records Community.",
      path: "/thank-you/calendario",
      noIndex: true,
    },
    confirmation: {
      eyebrow: "Descarga confirmada",
      personalizedTitlePrefix: "Tu calendario ya está listo,",
      fallbackTitle: "Tu calendario ya está listo",
      subtitle:
        "Puedes descargar la edición vigente ahora mismo desde esta página. Además, enviamos una copia de respaldo a tu correo.",
      inboxNotePrefix: "Enviamos una copia del enlace a",
      inboxReminder:
        "Si no ves nuestro correo en los próximos minutos, revisa las carpetas de Promociones o Spam y guarda nuestra dirección como contacto.",
      downloadButtonLabel: "Descargar PDF ahora",
      directAccessNote:
        "Guárdalo en tu dispositivo o imprímelo para acompañarte durante todo el mes.",
    },
    membershipBridge: {
      logoSrc: "/membresia/AlmaPresentelogo-plum.png",
      logoAlt: "Alma Presente",
      logoWidth: 520,
      logoHeight: 218,
      heading: "Si deseas vivir cada mes acompañado en comunidad",
      intro:
        "El calendario es una puerta de entrada. En Alma Presente caminamos cada ciclo juntos con práctica viva, encuentros en vivo y un espacio cuidado para sostener tu presencia.",
      pillars: [
        {
          id: "update-mensual",
          title: "Update Akáshico mensual",
          description:
            "Lectura profunda de la energía del mes con práctica guiada para integrar cada movimiento en tu vida diaria.",
          imageSrc: "/membresia/energiadelmomento.jpg",
          imageAlt:
            "Tamara sosteniendo un reloj clásico que representa los ciclos y la lectura energética de cada mes",
          imagePosition: "50% 46%",
        },
        {
          id: "encuentros-en-vivo",
          title: "Encuentros y prácticas en vivo",
          description:
            "Espacios regulares junto a Tamara y la comunidad para compartir preguntas, meditaciones y aperturas conscientes.",
          imageSrc: "/comunidad/IMG_8327.jpg",
          imageAlt:
            "Dos integrantes de la comunidad compartiendo una práctica con calidez y presencia",
          imagePosition: "50% 22%",
        },
        {
          id: "biblioteca-y-comunidad",
          title: "Biblioteca viva y comunidad",
          description:
            "Acceso permanente a grabaciones, meditaciones y un grupo cuidado donde no tienes que transitar los procesos en soledad.",
          imageSrc: "/membresia/bitacora-editorial.jpg",
          imageAlt:
            "Cuaderno abierto con pluma dorada sobre lino claro representando la biblioteca y prácticas escritas",
          imagePosition: "50% 50%",
        },
      ],
      ctaLabel: "Conocer Alma Presente",
      ctaHref: "/alma-presente",
    },
    initiationBridge: {
      eyebrow: "¿Prefieres aprender primero a leer tus propios Registros?",
      startDatePill: `Comienza el ${SCHEDULE_CONFIG.initiation.firstSessionDateShort} · 3 semanas en vivo`,
      heading: "Iniciación Akáshica en Vivo",
      description:
        "En 3 sábados en vivo y acompañados aprendes a abrir, calibrar y leer tus propios Registros Akáshicos con método y confianza en tu propia guía.",
      bonusNote:
        "Disponible como proceso independiente o incluida al 100% dentro del Plan Anual de Alma Presente.",
      photoSrc: "/iniciacion/identificacion/02-propias-lecturas.jpg",
      photoAlt:
        "Persona conectando con sus propios Registros Akáshicos en calma y presencia",
      weeks: [
        {
          id: "semana-1",
          dateLabel: SCHEDULE_CONFIG.initiation.sessions[0].weekBadge,
          outcome: "Recordar y abrir tu canal",
        },
        {
          id: "semana-2",
          dateLabel: SCHEDULE_CONFIG.initiation.sessions[1].weekBadge,
          outcome: "Calibrar tu percepción",
        },
        {
          id: "semana-3",
          dateLabel: SCHEDULE_CONFIG.initiation.sessions[2].weekBadge,
          outcome: "Leer con autonomía real",
        },
      ],
      ctaLabel: "Descubrir la Iniciación Akáshica",
      ctaHref: "/iniciacion",
    },
    support: {
      title: "¿No pudiste abrir el PDF o no recibiste el correo?",
      subtitle:
        "Escríbenos directamente y nuestro equipo te enviará el enlace del calendario vigente a la brevedad.",
    },
  },
};
