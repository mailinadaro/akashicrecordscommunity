import type { PageMetadataInput } from "@/lib/seo/metadata";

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
  };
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
    readonly support: {
      readonly title: string;
      readonly subtitle: string;
    };
  };
}

/**
 * Configuration for the 2026 Integration & 2027 Visualization Workbook funnel.
 *
 * When the final PDF from Tamara is ready:
 * 1. Save it at `public/lead-magnets/workbook-integracion-2026-2027.pdf`
 * 2. Flip `currentEdition.isPdfReady` to `true` (and optionally update `pageCount` / `heroImageSrc`)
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
    isPdfReady: false,
    cycleLabel: "Integración 2026 · Visión 2027",
    editionBadge: "Guía imprimible · Cierre 2026 y Visión 2027",
    pageCount: 30,
    exerciseCount: 12,
    filePath: "/lead-magnets/workbook-integracion-2026-2027.pdf",
    downloadFileName: "Workbook-Integracion-2026-Visualizacion-2027-Akashic.pdf",
    fileFormatSummary: "PDF A4 · 12 ejercicios y plantillas imprimibles",
    heroImageSrc: "/membresia/bitacora-editorial.jpg",
    heroImageAlt:
      "Cuaderno abierto con pluma dorada sobre tela de lino claro para el Workbook de Integración 2026 y Visualización 2027",
    secondaryImageSrc: "/membresia/manual-abc-editorial.jpg",
    secondaryImageAlt:
      "Espacio cálido de escritura consciente y reflexión de fin de año",
  },
  metadata: {
    title: "Workbook de Integración 2026 y Visualización 2027 Gratis",
    description:
      "Descarga gratis el Workbook de Cierre de Año de Akashic Records Community: 12 ejercicios y plantillas imprimibles para integrar 2026, ordenar prioridades y visualizar 2027.",
    path: "/lead-magnet/workbook",
    image: {
      url: "/membresia/bitacora-editorial.jpg",
      width: 1200,
      height: 1500,
      alt: "Workbook de Integración 2026 y Visualización 2027 de Akashic Records Community",
    },
  },
  hero: {
    title: "Workbook de Integración 2026 y Visión 2027",
    subtitle:
      "12 ejercicios y plantillas imprimibles para cerrar tu 2026 con gratitud, ordenar tus prioridades y visualizar tu 2027.",
  },
  form: {
    nameLabel: "Tu nombre",
    namePlaceholder: "Escribe tu nombre",
    emailLabel: "Tu mejor correo electrónico",
    emailPlaceholder: "ejemplo@correo.com",
    submitLabel: "Recibir el workbook gratis",
    submittingLabel: "Registrando tu acceso...",
    redirectingLabel: "Abriendo tu confirmación...",
    footnote:
      "Acceso gratuito por correo con las plantillas listas para imprimir o completar a mano. Cero spam.",
  },
  journeyPhases: {
    heading: "Un recorrido en tres momentos para cerrar y sembrar",
    intro:
      "Organizamos los 12 ejercicios en tres etapas claras para que avances sin prisa y lleves cada reflexión a decisiones reales.",
    phases: [
      {
        id: "integrar-2026",
        phaseNumber: "01",
        title: "Integrar y cerrar 2026",
        summary:
          "Mira el año vivido con honestidad y ternura para reconocer lo aprendido y soltar lo que ya cumplió su ciclo.",
        exercises: [
          "Escritura automática de diciembre",
          "Logros y aprendizajes mes a mes",
          "Rueda de la Vida en 8 áreas",
          "Diario de gratitud y reflexiones de cierre",
        ],
        engravingSrc: "/grabados antiguos/vector mano y pluma.png",
        engravingAlt: "Grabado antiguo de mano escribiendo con pluma",
      },
      {
        id: "ordenar-prioridades",
        phaseNumber: "02",
        title: "Ordenar prioridades y hábitos",
        summary:
          "Pasa de la intuición a la acción serena filtrando qué metas merecen tu energía y cómo sostenerlas semana a semana.",
        exercises: [
          "Matriz de impacto y esfuerzo",
          "Prioridad en mis acciones",
          "Filtrando mis objetivos desde el propósito",
          "Habit Tracker anual visual",
        ],
        engravingSrc: "/grabados antiguos/vector papiro.png",
        engravingAlt: "Grabado antiguo de papiro y manuscrito",
      },
      {
        id: "sembrar-2027",
        phaseNumber: "03",
        title: "Sembrar y visualizar 2027",
        summary:
          "Consagra tu intención del nuevo ciclo integrando tus cuatro elementos y dejando una carta sellada para tu yo futuro.",
        exercises: [
          "Ritual de inicio de año con vela y papel",
          "Equilibrando Tierra, Aire, Agua y Fuego",
          "Intenciones concretas por elemento",
          "Carta a tu yo futuro para abrir al cierre",
        ],
        engravingSrc: "/grabados antiguos/vector astrolabio.png",
        engravingAlt: "Grabado antiguo de astrolabio",
      },
    ],
  },
  practiceGuide: {
    heading: "Cómo habitar este cuaderno a tu propio ritmo",
    quote:
      "Los procesos del alma son espiralados: nunca volvemos a pasar por el mismo lugar, aunque así parezca, estamos en una octava superior.",
    authorName: "Tamara Ciriza",
    authorRole: "Creadora y Directora de Akashic Records Community",
    portraitSrc: "/tamara/tamara_cutout_adapted.png",
    portraitAlt: "Retrato de Tamara Ciriza, directora de Akashic Records Community",
    tips: [
      {
        id: "tomate-tu-tiempo",
        title: "Tómate tu tiempo",
        description:
          "No hay prisa ni fechas rígidas. Agenda pequeños momentos de silencio para volver al cuaderno cuando lo sientas.",
      },
      {
        id: "se-autentico",
        title: "Sé auténtico",
        description:
          "No existen respuestas correctas o incorrectas. Escribe desde la honestidad más simple contigo.",
      },
      {
        id: "celebra-el-proceso",
        title: "Celebra el proceso",
        description:
          "Cada paso reconocido cuenta como avance. Honra lo recorrido antes de proyectar lo nuevo.",
      },
    ],
  },
  closingCta: {
    heading: "Empieza hoy tu ritual de cierre y visión",
    body: "Deja tu nombre y correo para recibir el Workbook de Integración 2026 y Visualización 2027 directamente en tu bandeja de entrada.",
    ctaLabel: "Recibir el workbook gratis",
    ctaHref: "#descargar",
  },
  thankYou: {
    metadata: {
      title: "Tu Workbook 2026 y 2027 está en camino",
      description:
        "Confirmación de registro para recibir el Workbook de Integración 2026 y Visualización 2027 de Akashic Records Community.",
      path: "/thank-you/workbook",
      noIndex: true,
    },
    confirmation: {
      eyebrow: "Registro confirmado",
      personalizedTitlePrefix: "Tu lugar para el workbook está listo,",
      fallbackTitle: "Tu workbook está en camino",
      subtitleWhenReady:
        "Puedes descargar el Workbook ahora mismo desde esta página. Además, enviamos una copia de respaldo directo a tu correo.",
      subtitleWhenEmailOnly:
        "Tu registro quedó guardado correctamente. Recibirás el enlace de descarga del Workbook directamente en tu bandeja de entrada.",
      inboxNotePrefix: "Enviaremos el acceso a",
      inboxReminder:
        "Si no ves nuestro correo en los próximos minutos, revisa las carpetas de Promociones o Spam y guarda nuestra dirección como contacto.",
      downloadButtonLabel: "Descargar workbook en PDF",
      directAccessNote:
        "Imprímelo o tenlo cerca de tu cuaderno para recorrer las 12 prácticas a tu propio ritmo.",
      emailDeliveryTitle: "Workbook · Integración 2026 y Visión 2027",
      emailDeliveryNote:
        "12 ejercicios imprimibles en tres etapas para cerrar tu año con presencia y sembrar tu nuevo ciclo.",
    },
    membershipBridge: {
      logoSrc: "/membresia/AlmaPresentelogo-plum.png",
      logoAlt: "Alma Presente",
      logoWidth: 520,
      logoHeight: 218,
      heading: "Si deseas sostener tu práctica acompañada todo 2027",
      intro:
        "El workbook abre el umbral del nuevo año. En Alma Presente caminamos cada mes juntas con práctica viva, encuentros en vivo y un espacio cuidado para sostener tu presencia.",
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
    support: {
      title: "¿No recibiste tu correo o necesitas ayuda con tu acceso?",
      subtitle:
        "Escríbenos directamente y nuestro equipo te ayudará a resolverlo a la brevedad.",
    },
  },
};
