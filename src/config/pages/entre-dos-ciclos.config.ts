import type { PageMetadataInput } from "@/lib/seo/metadata";

export type EntreDosCiclosMode = "live" | "replay";

export interface EntreDosCiclosHighlightItem {
  readonly title: string;
  readonly description: string;
}

export interface ReplayBridgePillarItem {
  readonly id: string;
  readonly icon: "compass" | "sparkles" | "users";
  readonly title: string;
  readonly description: string;
}

export interface ReplayInitiationWeekItem {
  readonly id: string;
  readonly dateLabel: string;
  readonly outcome: string;
}

export interface ReplayMembershipBridgeConfig {
  readonly transitionHeading: string;
  readonly transitionSubtitle: string;
  readonly deadlineIso: string;
  readonly countdownLabel: string;
  readonly countdownDeadlineTag: string;
  readonly almaPresente: {
    readonly logoSrc: string;
    readonly logoAlt: string;
    readonly logoWidth: number;
    readonly logoHeight: number;
    readonly launchPill: string;
    readonly heading: string;
    readonly audienceCue: string;
    readonly primaryPhotoSrc: string;
    readonly primaryPhotoAlt: string;
    readonly secondaryPhotoSrc: string;
    readonly secondaryPhotoAlt: string;
    readonly pillars: readonly ReplayBridgePillarItem[];
    readonly bonusBox: {
      readonly badge: string;
      readonly title: string;
      readonly description: string;
      readonly photoSrc: string;
      readonly photoAlt: string;
    };
    readonly ctaLabel: string;
    readonly ctaHref: string;
    readonly ctaMicroNote: string;
  };
  readonly iniciacion: {
    readonly forkLabel: string;
    readonly title: string;
    readonly startDatePill: string;
    readonly audienceCue: string;
    readonly promise: string;
    readonly photoSrc: string;
    readonly photoAlt: string;
    readonly weeks: readonly ReplayInitiationWeekItem[];
    readonly accessNote: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
  };
}

export interface EntreDosCiclosLiveConfig {
  readonly metadata: PageMetadataInput;
  readonly archiveMetadata: PageMetadataInput;
  readonly thankYouMetadata: PageMetadataInput;
  readonly archiveThankYouMetadata: PageMetadataInput;
}

export interface EntreDosCiclosReplayConfig {
  readonly metadata: PageMetadataInput;
  readonly badge: string;
  readonly availabilityLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly introLead: string;
  readonly highlightsHeading: string;
  readonly highlights: readonly EntreDosCiclosHighlightItem[];
  readonly form: {
    readonly origenRegistro: string;
    readonly evento: string;
    readonly redirectTo: string;
    readonly whatsappHelperText: string;
    readonly submitLabel: string;
    readonly submittingLabel: string;
    readonly footnote: string;
  };
  readonly thankYou: {
    readonly metadata: PageMetadataInput;
    readonly kicker: string;
    readonly personalizedTitlePrefix: string;
    readonly fallbackTitle: string;
    readonly subtitle: string;
    readonly availabilityNotice: string;
    readonly emailConfirmationPrefix: string;
    readonly video: {
      readonly embedUrl: string;
      readonly title: string;
      readonly badgeLabel: string;
      readonly helperNote: string;
    };
    readonly workbook: {
      readonly title: string;
      readonly formatSummary: string;
      readonly description: string;
      readonly previewImageSrc: string;
      readonly previewImageAlt: string;
      readonly downloadPath: string;
      readonly downloadFileName: string;
      readonly downloadButtonLabel: string;
      readonly driveUrl: string;
      readonly driveLinkLabel: string;
    };
    readonly membershipBridge: ReplayMembershipBridgeConfig;
    readonly closingNote: string;
  };
}

export interface EntreDosCiclosPageConfig {
  /**
   * Controls which experience renders on `/entre-dos-ciclos` and `/thank-you/entre-dos-ciclos`.
   * Flip back to `"live"` for the next annual live edition without moving routes or components.
   */
  readonly mode: EntreDosCiclosMode;
  readonly slug: string;
  readonly archiveSlug: string;
  readonly heroMedia: {
    readonly videoSrc: string;
    readonly posterSrc: string;
  };
  /**
   * Preserved alias for backwards compatibility with existing imports.
   */
  readonly metadata: PageMetadataInput;
  readonly live: EntreDosCiclosLiveConfig;
  readonly replay: EntreDosCiclosReplayConfig;
}

const HERO_MEDIA = {
  videoSrc: "/entre%20ciclos/Crear_video_animado_de_h%C3%A9roe_c135dbfb_1080p.mp4",
  posterSrc: "/entre%20ciclos/Screenshot_2026-11-20_175636.png_b58ab2ce_2K.jpg",
} as const;

const LIVE_OG_IMAGE = {
  url: "/og/entre-dos-ciclos2.jpg",
  width: 1200,
  height: 630,
  alt: "Entre Dos Ciclos: Integrar el 2026 y abrirnos con claridad al 2027 - Akashic Records Community",
} as const;

const REPLAY_OG_IMAGE = {
  url: "/og/entre-dos-ciclos-replay.jpg",
  width: 1200,
  height: 630,
  alt: "Entre Dos Ciclos: Replay gratuita y Workbook PDF 2026-2027 disponible hasta el 15 de enero - Akashic Records Community",
} as const;

const LIVE_METADATA: PageMetadataInput = {
  title: "Entre Dos Ciclos - Encuentro Online Gratuito | Akashic Records Community",
  absoluteTitle: true,
  description:
    "Encuentro online gratuito el 12 de diciembre (10:00 a 12:00 hs México). Meditación guiada de integración del 2026, panorama astrológico 2027 y canalización en vivo con Tamara Ciriza.",
  path: "/entre-dos-ciclos",
  image: LIVE_OG_IMAGE,
};

const REPLAY_METADATA: PageMetadataInput = {
  title: "Replay + Workbook Gratis: Entre Dos Ciclos | Akashic Records Community",
  absoluteTitle: true,
  description:
    "Accede gratis a la grabación completa de Entre Dos Ciclos y descarga el Workbook 2026-2027. Disponible hasta el 15 de enero de 2027 junto a Tamara Ciriza.",
  path: "/entre-dos-ciclos",
  image: REPLAY_OG_IMAGE,
};

export const entreDosCiclosConfig: EntreDosCiclosPageConfig = {
  mode: "replay",
  slug: "/entre-dos-ciclos",
  archiveSlug: "/entre-dos-ciclos/en-vivo",
  heroMedia: HERO_MEDIA,
  metadata: REPLAY_METADATA,
  live: {
    metadata: LIVE_METADATA,
    archiveMetadata: {
      ...LIVE_METADATA,
      path: "/entre-dos-ciclos/en-vivo",
      noIndex: true,
    },
    thankYouMetadata: {
      title: "¡Falta 1 paso para completar tu registro! | Entre Dos Ciclos",
      absoluteTitle: true,
      description:
        "Tu registro a Entre Dos Ciclos está al 70%. Entra al grupo exclusivo de WhatsApp para completarlo y recibir el acceso al encuentro del 12 de diciembre de 2026.",
      path: "/thank-you/entre-dos-ciclos",
      image: {
        url: "/og/entre-dos-ciclos.jpg",
        width: 1200,
        height: 630,
        alt: "Entre Dos Ciclos - Akashic Records Community",
      },
      noIndex: true,
    },
    archiveThankYouMetadata: {
      title: "Archivo de Confirmación En Vivo | Entre Dos Ciclos",
      absoluteTitle: true,
      description:
        "Referencia interna de la página de confirmación de la edición en vivo de Entre Dos Ciclos.",
      path: "/thank-you/entre-dos-ciclos/en-vivo",
      image: {
        url: "/og/entre-dos-ciclos.jpg",
        width: 1200,
        height: 630,
        alt: "Entre Dos Ciclos - Akashic Records Community",
      },
      noIndex: true,
    },
  },
  replay: {
    metadata: REPLAY_METADATA,
    badge: "REPLAY GRATUITA + WORKBOOK PDF",
    availabilityLabel: "Disponible hasta el 15 de enero de 2027",
    title: "Entre Dos Ciclos",
    subtitle:
      "Revive el encuentro completo y descarga tu Workbook para integrar el 2026 y abrirte con claridad al 2027.",
    introLead:
      "Si no pudiste acompañarnos en vivo, aquí tienes acceso inmediato a la grabación completa guiada por Tamara Ciriza y al cuaderno de ejercicios imprimible. Sin costo.",
    highlightsHeading: "Qué vas a recibir al instante:",
    highlights: [
      {
        title: "Grabación completa del encuentro (2 horas):",
        description:
          "Meditación guiada de integración del 2026, panorama astrológico 2027 y canalización para alinear tus próximos pasos.",
      },
      {
        title: "Workbook 2026-2027 imprimible en PDF:",
        description:
          "Ejercicios guiados para cerrar el ciclo con presencia, ordenar tus prioridades y sembrar tu intención para el nuevo año.",
      },
      {
        title: "Acceso abierto hasta el 15 de enero:",
        description:
          "Velo a tu propio ritmo antes del inicio de la Iniciación Akáshica el 16 de enero de 2027.",
      },
    ],
    form: {
      origenRegistro: "replay-entre-dos-ciclos",
      evento: "REPLAY_ENTRE_DOS_CICLOS_DIC_2026",
      redirectTo: "/thank-you/entre-dos-ciclos",
      whatsappHelperText: "(para avisos y novedades del nuevo ciclo)",
      submitLabel: "VER REPLAY Y WORKBOOK",
      submittingLabel: "HABILITANDO TU ACCESO...",
      footnote:
        "100% gratuito. Al completar el formulario accedes al video y al Workbook PDF en la siguiente pantalla.",
    },
    thankYou: {
      metadata: {
        title: "Bienvenido a tu Replay y Workbook | Entre Dos Ciclos",
        absoluteTitle: true,
        description:
          "Ya tienes acceso inmediato a la grabación completa de Entre Dos Ciclos y a la descarga del Workbook 2026-2027. Disponible hasta el 15 de enero de 2027.",
        path: "/thank-you/entre-dos-ciclos",
        image: REPLAY_OG_IMAGE,
        noIndex: true,
      },
      kicker: "Acceso habilitado · Replay",
      personalizedTitlePrefix: "Bienvenido,",
      fallbackTitle: "Bienvenido a tu Replay de Entre Dos Ciclos",
      subtitle:
        "Aquí tienes la grabación completa del encuentro y tu Workbook imprimible para recorrer el cierre del 2026 y la apertura al 2027 a tu propio ritmo.",
      availabilityNotice:
        "Esta grabación estará disponible hasta el 15 de enero de 2027, antes del comienzo de la Iniciación Akáshica el 16 de enero.",
      emailConfirmationPrefix: "Registro confirmado para",
      video: {
        embedUrl:
          "https://www.youtube.com/embed/_CZs-ygwbOE?si=dpUa4TUvQJsEQidM&start=11",
        title: "Replay Entre Dos Ciclos - Akashic Records Community",
        badgeLabel: "Disponible hasta el 15 de enero",
        helperNote:
          "Consejo: ten tu Workbook a mano y un espacio tranquilo para realizar la meditación y anotar lo que recibas.",
      },
      workbook: {
        title: "Workbook de Integración 2026 y Visión 2027",
        formatSummary: "PDF A4 · 15 páginas · 11 ejercicios imprimibles",
        description:
          "Descarga el cuaderno oficial del encuentro para trabajar con pausa cada ejercicio de cierre, orden interior y proyección de tu nuevo ciclo.",
        previewImageSrc: "/membresia/bitacora-editorial.jpg",
        previewImageAlt:
          "Cuaderno abierto con pluma dorada representando el Workbook de Entre Dos Ciclos 2026-2027",
        downloadPath: "/lead-magnets/WORKBOOK%202026-2027.pdf",
        downloadFileName: "Workbook-Entre-Dos-Ciclos-2026-2027.pdf",
        downloadButtonLabel: "Descargar Workbook PDF",
        driveUrl:
          "https://drive.google.com/file/d/1BSWkVDvPB8qA7tTfgvqdd1AeciUtEZ11/view?usp=drive_link",
        driveLinkLabel: "Abrir en Google Drive",
      },
      membershipBridge: {
        transitionHeading:
          "Entre Dos Ciclos te abrió el mapa. No lo sueltes cuando vuelva la rutina.",
        transitionSubtitle:
          "Dos horas despiertan claridad. Un proceso acompañado transforma todo tu 2027.",
        deadlineIso: "2027-01-16T05:59:59Z",
        countdownLabel: "Ventana especial de lanzamiento",
        countdownDeadlineTag: "El bono 100% bonificado cierra el 15 de enero",
        almaPresente: {
          logoSrc: "/membresia/AlmaPresentelogo-trimmed.png",
          logoAlt: "Alma Presente",
          logoWidth: 568,
          logoHeight: 274,
          launchPill: "Preventa 2027 · Inicio 4 de enero",
          heading:
            "Sostén tu práctica todo 2027 y aprovecha la energía real de cada mes en comunidad",
          audienceCue:
            "Para quienes quieren dejar atrás las prácticas aisladas que abandonan en febrero y caminar acompañados ciclo a ciclo.",
          primaryPhotoSrc: "/membresia/energiadelmomento.jpg",
          primaryPhotoAlt:
            "Tamara sosteniendo un reloj clásico representando la lectura energética de cada ciclo mensual",
          secondaryPhotoSrc: "/comunidad/IMG_8327.jpg",
          secondaryPhotoAlt:
            "Integrantes de la comunidad de Alma Presente compartiendo un momento cálido de práctica",
          pillars: [
            {
              id: "energia-mensual",
              icon: "compass",
              title: "Energía real del mes",
              description:
                "Lectura astrológica y canalización cada ciclo para decidir con calma y dirección.",
            },
            {
              id: "practica-viva",
              icon: "sparkles",
              title: "Práctica viva y constante",
              description:
                "Meditaciones semanales y cuaderno mensual para bajar tu espiritualidad a lo cotidiano.",
            },
            {
              id: "comunidad-real",
              icon: "users",
              title: "Comunidad que sostiene",
              description:
                "Círculos de integración para compartir procesos reales sin transitar el año en soledad.",
            },
          ],
          bonusBox: {
            badge: "Bono de lanzamiento · 100% bonificada",
            title: "Iniciación Akáshica en Vivo incluida en el Plan Anual",
            description:
              "Solo hasta el 15 de enero: al elegir el Plan Anual de Alma Presente accedes sin costo adicional a las 3 semanas en vivo de Iniciación (16, 23 y 30 de enero), Manual El ABC Akáshico y Bitácora de 21 días.",
            photoSrc: "/tamara/tamara10.jpg",
            photoAlt:
              "Tamara Ciriza guiando un encuentro en vivo de Iniciación Akáshica",
          },
          ctaLabel: "Ver todo lo que incluye Alma Presente",
          ctaHref: "/alma-presente",
          ctaMicroNote:
            "Explora la experiencia completa, el ritmo mensual y cómo funciona el bono de lanzamiento.",
        },
        iniciacion: {
          forkLabel: "¿Buscas dar primero el paso de aprender a leer tus Registros?",
          title: "Iniciación Akáshica en Vivo",
          startDatePill: "Comienza el 16 de enero",
          audienceCue:
            "Para quienes sienten el llamado de escuchar su propia guía con claridad, sin desconfiar de su propia intuición.",
          promise:
            "En 3 semanas en vivo y acompañado, abres tus propios Registros Akáshicos y atraviesas un proceso guiado para leerte con método y autonomía.",
          photoSrc: "/iniciacion/identificacion/02-propias-lecturas.jpg",
          photoAlt:
            "Persona conectando con sus propios Registros Akáshicos en calma y presencia",
          weeks: [
            {
              id: "semana-1",
              dateLabel: "16 Ene · Semana 1",
              outcome: "Recordar y abrir tu canal",
            },
            {
              id: "semana-2",
              dateLabel: "23 Ene · Semana 2",
              outcome: "Calibrar tu percepción",
            },
            {
              id: "semana-3",
              dateLabel: "30 Ene · Semana 3",
              outcome: "Leer tus Registros con autonomía",
            },
          ],
          accessNote:
            "Disponible como proceso independiente o incluida al 100% dentro del Plan Anual de Alma Presente.",
          ctaLabel: "Descubrir la Iniciación Akáshica",
          ctaHref: "/iniciacion",
        },
      },
      closingNote:
        "Guarda esta página o descarga el Workbook hoy mismo para disfrutar el recorrido completo antes del 15 de enero.",
    },
  },
};

export function getActiveEntreDosCiclosMetadata(): PageMetadataInput {
  return entreDosCiclosConfig.mode === "replay"
    ? entreDosCiclosConfig.replay.metadata
    : entreDosCiclosConfig.live.metadata;
}

export function getActiveEntreDosCiclosThankYouMetadata(): PageMetadataInput {
  return entreDosCiclosConfig.mode === "replay"
    ? entreDosCiclosConfig.replay.thankYou.metadata
    : entreDosCiclosConfig.live.thankYouMetadata;
}

export default entreDosCiclosConfig;
