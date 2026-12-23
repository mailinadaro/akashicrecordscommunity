import type { PageMetadataInput } from "@/lib/seo/metadata";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
import type { InitiationBridgeConfig } from "@/components/sections/thank-you/common/InitiationBridgeCard";

export interface WorkbookPhaseItem {
  readonly id: string;
  readonly phaseNumber: string;
  readonly title: string;
  readonly summary: string;
  readonly exercises: readonly string[];
  readonly engravingSrc: string;
  readonly engravingAlt: string;
}

export interface WorkbookJourneyTip {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface WorkbookPreviewPage {
  readonly id: string;
  readonly pageNumber: string;
  readonly title: string;
  readonly caption: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface WorkbookMembershipPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imagePosition?: string;
}

export interface WorkbookLeadMagnetConfig {
  readonly kit: {
    readonly origenCaptacion: string;
    readonly formName: string;
    readonly defaultFormId: string;
    readonly tagName: string;
    readonly defaultTagId: string;
  };
  readonly thankYouPath: string;
  readonly currentEdition: {
    readonly isPdfReady: boolean;
    readonly cycleLabel: string;
    readonly editionBadge: string;
    readonly pageCount: number;
    readonly exerciseCount: number;
    readonly filePath: string;
    readonly downloadFileName: string;
    readonly fileFormatSummary: string;
    readonly heroImageSrc: string;
    readonly heroImageAlt: string;
    readonly secondaryImageSrc: string;
    readonly secondaryImageAlt: string;
    readonly previewCoverSrc: string;
    readonly previewCoverAlt: string;
    readonly previewCoverWidth: number;
    readonly previewCoverHeight: number;
    readonly previewPages: readonly WorkbookPreviewPage[];
  };
  readonly metadata: PageMetadataInput;
  readonly hero: {
    readonly title: string;
    readonly subtitle: string;
  };
  readonly insidePreview: {
    readonly heading: string;
    readonly intro: string;
    readonly pages: readonly WorkbookPreviewPage[];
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
  readonly journeyPhases: {
    readonly heading: string;
    readonly intro: string;
    readonly phases: readonly WorkbookPhaseItem[];
  };
  readonly practiceGuide: {
    readonly heading: string;
    readonly quote: string;
    readonly authorName: string;
    readonly authorRole: string;
    readonly portraitSrc: string;
    readonly portraitAlt: string;
    readonly tips: readonly WorkbookJourneyTip[];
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
      readonly subtitleWhenReady: string;
      readonly subtitleWhenEmailOnly: string;
      readonly inboxNotePrefix: string;
      readonly inboxReminder: string;
      readonly downloadButtonLabel: string;
      readonly directAccessNote: string;
      readonly emailDeliveryTitle: string;
      readonly emailDeliveryNote: string;
    };
    readonly membershipBridge: {
      readonly logoSrc: string;
      readonly logoAlt: string;
      readonly logoWidth: number;
      readonly logoHeight: number;
      readonly heading: string;
      readonly intro: string;
      readonly pillars: readonly WorkbookMembershipPillar[];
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
 * Configuration for the "Workbook Entre Dos Ciclos: Cerrar 2026 · Habitar 2027" lead-magnet funnel.
 *
 * PDF asset: `public/lead-magnets/WORKBOOK 2026-2027.pdf` (15 pages, 11 exercises:
 * 5 to close 2026, 5 to open 2027, and 1 monthly check-in practice + closing letter).
 */
export const workbookLeadMagnetConfig: WorkbookLeadMagnetConfig = {
  kit: {
    origenCaptacion: "lead-magnet-workbook",
    formName: "WOORKBOOK-  FIN DE AÑO",
    defaultFormId: "10315045",
    tagName: "LEAD_MAGNET_WORKBOOK",
    defaultTagId: "27198651",
  },
  thankYouPath: "/thank-you/workbook",
  currentEdition: {
    isPdfReady: true,
    cycleLabel: "Cerrar 2026 · Habitar 2027",
    editionBadge: "Workbook Entre Dos Ciclos · Guía imprimible",
    pageCount: 15,
    exerciseCount: 11,
    filePath: "/lead-magnets/WORKBOOK%202026-2027.pdf",
    downloadFileName: "Workbook-Entre-Dos-Ciclos-2026-2027.pdf",
    fileFormatSummary: "PDF A4 · 15 páginas · 11 ejercicios imprimibles",
    heroImageSrc: "/lead-magnets/workbook-preview-portada.jpg",
    heroImageAlt:
      "Portada original del Workbook Entre Dos Ciclos: Cerrar 2026 y Habitar 2027 de Akashic Records Community",
    secondaryImageSrc: "/lead-magnets/workbook-preview-bienvenida.jpg",
    secondaryImageAlt:
      "Página de bienvenida del Workbook Entre Dos Ciclos con el recorrido de 11 ejercicios",
    previewCoverSrc: "/lead-magnets/workbook-preview-portada.jpg",
    previewCoverAlt:
      "Portada original del Workbook Entre Dos Ciclos: Cerrar 2026 · Habitar 2027 con ilustración de ballena y luna",
    previewCoverWidth: 819,
    previewCoverHeight: 1158,
    previewPages: [
      {
        id: "bienvenida",
        pageNumber: "Pág. 02",
        title: "Bienvenida",
        caption: "El mapa de los 11 ejercicios en tres momentos.",
        src: "/lead-magnets/workbook-preview-bienvenida.jpg",
        alt: "Página 2 del Workbook Entre Dos Ciclos: Bienvenida y estructura de los 11 ejercicios",
        width: 819,
        height: 1158,
      },
      {
        id: "como-usar",
        pageNumber: "Pág. 03",
        title: "Cómo usar este workbook",
        caption: "Las cuatro claves para habitar el cuaderno sin exigencia.",
        src: "/lead-magnets/workbook-preview-como-usar.jpg",
        alt: "Página 3 del Workbook Entre Dos Ciclos: Cómo usar este workbook — Reflexiona, Escribe, Siente, Integra",
        width: 819,
        height: 1158,
      },
      {
        id: "ejercicio-01",
        pageNumber: "Pág. 04",
        title: "01 · La cartografía de mi año",
        caption: "Primera plantilla imprimible para recordar 2026 trimestre a trimestre.",
        src: "/lead-magnets/workbook-preview-ejercicio-01.jpg",
        alt: "Página 4 del Workbook Entre Dos Ciclos: Ejercicio 01 La cartografía de mi año",
        width: 819,
        height: 1158,
      },
    ],
  },
  metadata: {
    title: "Workbook Entre Dos Ciclos: Cerrar 2026 y Habitar 2027 Gratis",
    description:
      "Descarga gratis el Workbook Entre Dos Ciclos de Akashic Records Community: 11 ejercicios imprimibles (5 para cerrar 2026, 5 para abrir 2027 y 1 práctica mensual) para honrar lo vivido y darle dirección a tu año.",
    path: "/lead-magnet/workbook",
    image: {
      url: "/lead-magnets/workbook-preview-portada.jpg",
      width: 819,
      height: 1158,
      alt: "Workbook Entre Dos Ciclos: Cerrar 2026 y Habitar 2027 de Akashic Records Community",
    },
  },
  hero: {
    title: "Workbook para Cerrar 2026 y Habitar 2027",
    subtitle:
      "11 ejercicios simples y profundos en PDF imprimible: 5 para cerrar 2026, 5 para abrir 2027 y 1 práctica mensual para acompañarte todo el año.",
  },
  insidePreview: {
    heading: "Un vistazo por dentro antes de descargarlo",
    intro:
      "Estas son las primeras páginas reales del cuaderno: 15 hojas en formato A4 ilustradas y listas para imprimir o completar a tu ritmo.",
    pages: [
      {
        id: "bienvenida",
        pageNumber: "Pág. 02",
        title: "Bienvenida",
        caption: "El mapa completo de los 11 ejercicios en tres momentos.",
        src: "/lead-magnets/workbook-preview-bienvenida.jpg",
        alt: "Página 2 del Workbook Entre Dos Ciclos: Bienvenida y estructura de los 11 ejercicios",
        width: 819,
        height: 1158,
      },
      {
        id: "como-usar",
        pageNumber: "Pág. 03",
        title: "Cómo usar este workbook",
        caption: "Las cuatro claves para habitar cada práctica sin exigencia.",
        src: "/lead-magnets/workbook-preview-como-usar.jpg",
        alt: "Página 3 del Workbook Entre Dos Ciclos: Cómo usar este workbook — Reflexiona, Escribe, Siente, Integra",
        width: 819,
        height: 1158,
      },
      {
        id: "ejercicio-01",
        pageNumber: "Pág. 04",
        title: "01 · La cartografía de mi año",
        caption: "Primera plantilla imprimible para recordar 2026 trimestre a trimestre.",
        src: "/lead-magnets/workbook-preview-ejercicio-01.jpg",
        alt: "Página 4 del Workbook Entre Dos Ciclos: Ejercicio 01 La cartografía de mi año",
        width: 819,
        height: 1158,
      },
    ],
  },
  form: {
    nameLabel: "Tu nombre",
    namePlaceholder: "Escribe tu nombre",
    emailLabel: "Tu mejor correo electrónico",
    emailPlaceholder: "ejemplo@correo.com",
    submitLabel: "Descargar el workbook gratis",
    submittingLabel: "Preparando tu descarga...",
    redirectingLabel: "Abriendo tu descarga...",
    footnote:
      "Descarga directa en PDF al completar tu registro, más una copia de respaldo en tu correo. Cero spam.",
  },
  journeyPhases: {
    heading: "11 ejercicios en tres momentos para cerrar y habitar tu año",
    intro:
      "No se trata de evaluar tu rendimiento ni de exigirte más, sino de reconocer lo vivido con honestidad y ternura, soltar lo que ya no va y darle dirección a lo que sí quieres cultivar.",
    phases: [
      {
        id: "cerrar-2026",
        phaseNumber: "01",
        title: "Cerrar 2026 · Hacer espacio",
        summary:
          "5 ejercicios para recordar, agradecer, destilar la sabiduría del año y despedir con conciencia lo que cumplió su ciclo.",
        exercises: [
          "01 · La cartografía de mi año",
          "02 · El inventario invisible",
          "03 · Lo que me sostuvo",
          "04 · Destilar la experiencia",
          "05 · Una despedida consciente",
        ],
        engravingSrc: "/grabados antiguos/vector mano y pluma.png",
        engravingAlt: "Grabado antiguo de mano escribiendo con pluma",
      },
      {
        id: "abrir-2027",
        phaseNumber: "02",
        title: "Abrir 2027 · Darle dirección a la vida",
        summary:
          "5 ejercicios para escuchar qué necesita tu vida, revisar lealtades inconscientes, elegir tu brújula interior y ordenar tus prioridades.",
        exercises: [
          "06 · ¿Qué necesita mi vida de mí?",
          "07 · Las lealtades que quiero revisar",
          "08 · Mi brújula interior",
          "09 · Mi mapa de vida 2027",
          "10 · Hacerle espacio a lo importante",
        ],
        engravingSrc: "/grabados antiguos/vector papiro.png",
        engravingAlt: "Grabado antiguo de papiro y manuscrito",
      },
      {
        id: "volver-al-centro-2027",
        phaseNumber: "03",
        title: "Volver al centro durante todo 2027",
        summary:
          "1 práctica mensual de 15 minutos, junto a una carta final de Tamara, para permanecer cerca de ti y ajustar el rumbo mes a mes.",
        exercises: [
          "11 · Mi encuentro mensual conmigo (15 minutos)",
          "Pausa para revisar qué te nutrió, qué te pesa y tu congruencia",
          "Un gesto concreto de amor hacia ti para el próximo mes",
          "Carta de cierre de Tamara: «Que no se nos olvide vivir»",
        ],
        engravingSrc: "/grabados antiguos/vector astrolabio.png",
        engravingAlt: "Grabado antiguo de astrolabio",
      },
    ],
  },
  practiceGuide: {
    heading: "Cómo usar este workbook a tu propio ritmo",
    quote:
      "Que el próximo año nos encuentre presentes y que, entre todas las cosas que queremos hacer con nuestra vida, no nos olvidemos de vivirla.",
    authorName: "Tamara Ciriza",
    authorRole: "Creadora y Directora de Akashic Records Community",
    portraitSrc: "/tamara/tamara_cutout_adapted.png",
    portraitAlt: "Retrato de Tamara Ciriza, directora de Akashic Records Community",
    tips: [
      {
        id: "reflexiona",
        title: "Reflexiona",
        description:
          "Con honestidad y sin juicio. Este cuaderno no busca medir tu rendimiento, sino ofrecerte un espacio de encuentro contigo.",
      },
      {
        id: "escribe",
        title: "Escribe",
        description:
          "Lo que surja, aunque no tengas todas las respuestas. Puedes hacerlo en uno o varios días, en silencio, con un té o una vela encendida.",
      },
      {
        id: "siente",
        title: "Siente",
        description:
          "Lo que tu cuerpo y tu intuición te muestran, escuchando con pausa qué te pide tu vida en este nuevo ciclo.",
      },
      {
        id: "integra",
        title: "Integra",
        description:
          "A tu propio ritmo, volviendo a este material cada mes y siempre que lo necesites. Tomarte el tiempo también es parte del camino.",
      },
    ],
  },
  closingCta: {
    heading: "Empieza hoy tu pausa entre dos ciclos",
    body: "Deja tu nombre y correo para descargar al instante el Workbook Entre Dos Ciclos (Cerrar 2026 · Habitar 2027) en PDF imprimible.",
    ctaLabel: "Descargar el workbook gratis",
    ctaHref: "#descargar",
  },
  thankYou: {
    metadata: {
      title: "Tu Workbook Entre Dos Ciclos está listo para descargar",
      description:
        "Descarga ahora el Workbook Entre Dos Ciclos (Cerrar 2026 · Habitar 2027) de Akashic Records Community en PDF imprimible.",
      path: "/thank-you/workbook",
      noIndex: true,
    },
    confirmation: {
      eyebrow: "Registro confirmado",
      personalizedTitlePrefix: "Tu workbook ya está listo,",
      fallbackTitle: "Tu workbook ya está listo para descargar",
      subtitleWhenReady:
        "Puedes descargar el Workbook Entre Dos Ciclos ahora mismo desde esta página. Además, enviamos una copia de respaldo directo a tu correo.",
      subtitleWhenEmailOnly:
        "Tu registro quedó guardado correctamente. Recibirás el enlace de descarga del Workbook directamente en tu bandeja de entrada.",
      inboxNotePrefix: "También enviamos una copia de respaldo a",
      inboxReminder:
        "Si no ves nuestro correo en los próximos minutos, revisa las carpetas de Promociones o Spam y guarda nuestra dirección como contacto.",
      downloadButtonLabel: "Descargar workbook en PDF",
      directAccessNote:
        "Imprímelo o tenlo cerca de tu cuaderno para recorrer los 11 ejercicios a tu propio ritmo.",
      emailDeliveryTitle: "Workbook Entre Dos Ciclos",
      emailDeliveryNote:
        "11 ejercicios imprimibles (5 para cerrar 2026, 5 para abrir 2027 y 1 práctica mensual) para habitar tu nuevo ciclo con presencia.",
    },
    membershipBridge: {
      logoSrc: "/membresia/AlmaPresentelogo-plum.png",
      logoAlt: "Alma Presente",
      logoWidth: 520,
      logoHeight: 218,
      heading: "Si deseas sostener tu práctica acompañada todo 2027",
      intro:
        "El workbook abre el umbral del nuevo año y cierra con una práctica mensual pensada para acompañarte todo el ciclo. En Alma Presente caminamos cada mes juntas con práctica viva, encuentros en vivo y un espacio cuidado para sostener tu presencia.",
      pillars: [
        {
          id: "update-mensual",
          title: "Update Akáshico mensual",
          description:
            "Lectura profunda de la energía de cada mes con práctica guiada para integrar cada movimiento en tu vida diaria.",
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
          imageSrc: "/membresia/manual-abc-editorial.jpg",
          imageAlt:
            "Libro encuadernado en lino junto a una taza de té sobre mesa de madera con luz de ventana",
          imagePosition: "50% 62%",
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
      title: "¿No recibiste tu correo o necesitas ayuda con tu acceso?",
      subtitle:
        "Escríbenos directamente y nuestro equipo te ayudará a resolverlo a la brevedad.",
    },
  },
};
