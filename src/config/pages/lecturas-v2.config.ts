import type { PageMetadataInput } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site.config";

export interface LecturasPageBaseConfig {
  readonly route: string;
  readonly isSeasonalCampaign: boolean;
  readonly agendaStartDate: string;
  readonly whatsappBaseUrl: string;
  readonly paymentMethod: string;
  readonly prepPortalRoute: string;
  readonly prices: {
    readonly claridad: {
      readonly mxn: string;
      readonly usd: string;
    };
    readonly caminoDelAlma: {
      readonly mxn: string;
      readonly usd: string;
    };
  };
  readonly durations: {
    readonly claridad: string;
    readonly caminoDelAlma: string;
  };
}

/**
 * Single Source of Truth for `/lecturas-v2`.
 * Change `isSeasonalCampaign` to `false` in February 2027 to switch the entire
 * page to evergreen mode without modifying any component JSX.
 */
export const LECTURAS_PAGE_CONFIG: LecturasPageBaseConfig = {
  route: "/lecturas-v2",
  isSeasonalCampaign: true,
  agendaStartDate: "14 de enero de 2027",
  whatsappBaseUrl: siteConfig.contact.whatsapp,
  paymentMethod: "Transferencia bancaria coordinada por WhatsApp",
  prepPortalRoute: "/tu-espacio-de-preparacion",
  prices: {
    claridad: {
      mxn: "$4,800 MXN",
      usd: "240 USD",
    },
    caminoDelAlma: {
      mxn: "$7,000 MXN",
      usd: "350 USD",
    },
  },
  durations: {
    claridad: "3 a 4 horas",
    caminoDelAlma: "6 a 7 horas",
  },
};

/**
 * Builds a URL-encoded WhatsApp deep link using `LECTURAS_PAGE_CONFIG.whatsappBaseUrl`.
 */
export function buildLecturasV2WhatsAppUrl(
  message: string,
  baseUrl: string = LECTURAS_PAGE_CONFIG.whatsappBaseUrl
): string {
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
}

export interface LecturaHeroContent {
  readonly kicker: string;
  readonly title: string;
  readonly subtitle: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly trustMicrocopy: string;
  readonly portraitSrc: string;
  readonly portraitAlt: string;
}

export interface PainDreamItem {
  readonly number: string;
  readonly text: string;
}

export interface PainDreamBridgeContent {
  readonly sectionTitle: string;
  readonly introParagraph: string;
  readonly bridgeHeading: string;
  readonly items: readonly PainDreamItem[];
}

export interface LogisticsStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface LiveLogisticsContent {
  readonly sectionTitle: string;
  readonly steps: readonly LogisticsStep[];
  readonly logisticsBadges: readonly string[];
}

export interface PricingCardData {
  readonly id: "claridad" | "camino-del-alma";
  readonly featured: boolean;
  readonly badge: string;
  readonly title: string;
  readonly priceMxn: string;
  readonly priceUsd: string;
  readonly duration: string;
  readonly durationNote?: string;
  readonly summary: string;
  readonly idealForList: readonly string[];
  readonly includesList: readonly string[];
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export interface DualPricingContent {
  readonly sectionId: string;
  readonly sectionTitle: string;
  readonly sectionSubtitle: string;
  readonly paymentNote: string;
  readonly cards: readonly [PricingCardData, PricingCardData];
  readonly undecidedQuestion: string;
  readonly undecidedCtaLabel: string;
  readonly undecidedCtaHref: string;
}

export interface PrepKitResource {
  readonly id: string;
  readonly kind: "pdf" | "video";
  readonly formatLabel: string;
  readonly title: string;
  readonly description: string;
}

export interface SeasonalPrepKitContent {
  readonly kicker: string;
  readonly sectionTitle: string;
  readonly introText: string;
  readonly resources: readonly PrepKitResource[];
  readonly closingNote: string;
  readonly prepPortalRoute: string;
}

export interface AuthorAuthorityContent {
  readonly sectionTitle: string;
  readonly name: string;
  readonly role: string;
  readonly bioText: string;
  readonly portraitSrc: string;
  readonly portraitAlt: string;
}

export interface LecturasV2FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface FaqSectionContent {
  readonly sectionTitle: string;
  readonly sectionSubtitle: string;
  readonly items: readonly LecturasV2FaqItem[];
}

export interface FinalCtaBannerContent {
  readonly title: string;
  readonly subtitle: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export interface ResolvedLecturasV2Content {
  readonly isSeasonalCampaign: boolean;
  readonly metadata: PageMetadataInput;
  readonly hero: LecturaHeroContent;
  readonly painDreamBridge: PainDreamBridgeContent;
  readonly liveLogistics: LiveLogisticsContent;
  readonly dualPricing: DualPricingContent;
  readonly seasonalPrepKit: SeasonalPrepKitContent;
  readonly authorBio: AuthorAuthorityContent;
  readonly faq: FaqSectionContent;
  readonly finalCta: FinalCtaBannerContent;
}

export function getResolvedLecturasV2Content(
  config: LecturasPageBaseConfig = LECTURAS_PAGE_CONFIG
): ResolvedLecturasV2Content {
  const seasonal = config.isSeasonalCampaign;

  const claridadWhatsappMessage = seasonal
    ? "Hola, quiero reservar una Lectura de Claridad para la agenda a partir del 14 de enero."
    : "Hola, quiero reservar una Lectura de Claridad.";

  const caminoWhatsappMessage = seasonal
    ? "Hola, quiero reservar una Lectura Profunda de Camino del Alma para la agenda a partir del 14 de enero."
    : "Hola, quiero reservar una Lectura Profunda de Camino del Alma.";

  const undecidedWhatsappMessage =
    "Hola, quiero consultar cuál de las dos lecturas se adapta mejor a mi momento actual.";

  const finalBannerWhatsappMessage = seasonal
    ? "Hola, quiero consultar disponibilidad de horarios a partir del 14 de enero para una Lectura de Registros Akáshicos."
    : "Hola, quiero consultar disponibilidad de horarios para una Lectura de Registros Akáshicos.";

  return {
    isSeasonalCampaign: seasonal,
    metadata: {
      title: "Lecturas Akáshicas 1 a 1 con Tamara Ciriza · Agenda 2027",
      description: seasonal
        ? "Reserva tu espacio con prioridad de horario a partir del 14 de enero para tu Lectura de Claridad o Camino del Alma en vivo con Tamara Ciriza."
        : "Sesiones individuales en vivo de Registros Akáshicos con Tamara Ciriza: Lectura de Claridad o Lectura Profunda de Camino del Alma.",
      path: config.route,
      image: {
        url: "/tamara/tamara8.jpg",
        width: 1200,
        height: 630,
        alt: "Tamara Ciriza — Lecturas de Registros Akáshicos 1 a 1",
      },
    },
    hero: {
      kicker: seasonal
        ? "SESIONES PRIVADAS 1 A 1 · AGENDA ENERO 2027"
        : "SESIONES PRIVADAS 1 A 1",
      title: seasonal
        ? "Comienza el 2027 con claridad interior y un espacio cuidado para escucharte."
        : "Un espacio cuidado para escucharte y tomar decisiones con claridad interior.",
      subtitle: seasonal
        ? "Nuestra agenda de diciembre ya está completa. Ya puedes reservar tu lugar con prioridad de horario para las primeras sesiones individuales en vivo con Tamara Ciriza a partir del 14 de enero, ya sea en formato de Lectura de Claridad (breve y específica) o en una sesión profunda de Camino del Alma."
        : "Sesiones individuales en vivo con Tamara Ciriza para ordenar una encrucijada puntual en formato de Lectura de Claridad o profundizar en tu Camino del Alma.",
      primaryCtaLabel: "Ver lecturas y reservar mi espacio",
      primaryCtaHref: "#tipos-de-lectura",
      trustMicrocopy: seasonal
        ? "Sesiones en vivo a partir del 14 de enero · Tarifas 2027 vigentes · Coordinación y reserva por WhatsApp"
        : "Sesiones individuales en vivo · Tarifas vigentes · Coordinación y reserva por WhatsApp",
      portraitSrc: "/tamara/tamara8.jpg",
      portraitAlt: "Tamara Ciriza en un espacio sereno con luz natural",
    },
    painDreamBridge: {
      sectionTitle: seasonal
        ? "Qué es una lectura de Registros Akáshicos (y por qué hacerla al iniciar el año)"
        : "Qué es una lectura de Registros Akáshicos (y para qué abrir este espacio)",
      introParagraph:
        "Cuando terminas un ciclo con la cabeza saturada de pendientes y decisiones, lo que menos necesitas es teoría abstracta. Abrir tus Registros Akáshicos no consiste en adivinar el futuro ni en delegar tus decisiones en alguien más: es habilitar un espacio sereno de discernimiento para escuchar qué necesita tu proceso cuando el ruido mental no te deja ver con nitidez.",
      bridgeHeading: "¿En qué situaciones te ayuda abrir este espacio?",
      items: [
        {
          number: "01",
          text: "Cuando tienes una encrucijada concreta (un cambio laboral, un vínculo o una decisión pendiente) y necesitas ordenar qué es tuyo y qué es miedo.",
        },
        {
          number: "02",
          text: "Cuando sientes que repites las mismas trabas año tras año y quieres comprender el aprendizaje de fondo antes de trazar tu rumbo.",
        },
        {
          number: "03",
          text: "Cuando buscas claridad práctica para traducir tu intuición en pasos concretos para tu vida cotidiana.",
        },
      ],
    },
    liveLogistics: {
      sectionTitle: "Cómo funciona tu sesión paso a paso",
      steps: [
        {
          number: "01",
          title: "Eliges tu lectura y escribes por WhatsApp",
          description: seasonal
            ? "Seleccionas el formato que necesitas y nos escribes directo para ver los horarios disponibles a partir del 14 de enero."
            : "Seleccionas el formato que necesitas y nos escribes directo para ver los horarios disponibles en nuestra agenda.",
        },
        {
          number: "02",
          title: "Confirmas tu lugar por transferencia",
          description: seasonal
            ? "Bloqueas tu turno con prioridad de agenda mediante transferencia bancaria y recibes de inmediato el enlace a tu espacio de preparación."
            : "Bloqueas tu turno mediante transferencia bancaria y recibes de inmediato el enlace a tu espacio de preparación.",
        },
        {
          number: "03",
          title: "Nos encontramos en vivo por videollamada",
          description:
            "Tenemos tu sesión 1 a 1 junto a Tamara y, al terminar, te enviamos la grabación privada para que puedas volver a escucharla.",
        },
      ],
      logisticsBadges: seasonal
        ? [
            "Inicio de agenda: Jueves 14 de enero",
            "Modalidad: En vivo por videollamada",
            "Incluye grabación privada",
          ]
        : [
            "Agenda semanal abierta",
            "Modalidad: En vivo por videollamada",
            "Incluye grabación privada",
          ],
    },
    dualPricing: {
      sectionId: "tipos-de-lectura",
      sectionTitle: "Elige el formato que acompaña tu momento",
      sectionSubtitle:
        "Dos modalidades 1 a 1 en vivo con Tamara Ciriza para que escojas la profundidad que hoy necesitas.",
      paymentNote: config.paymentMethod,
      cards: [
        {
          id: "claridad",
          featured: false,
          badge: "CORTA Y ESPECÍFICA",
          title: "Lectura de Claridad",
          priceMxn: config.prices.claridad.mxn,
          priceUsd: config.prices.claridad.usd,
          duration: config.durations.claridad,
          summary: seasonal
            ? "Un encuentro ágil y enfocado para ordenar una situación puntual, destrabar una decisión concreta o recibir orientación práctica sobre un tema específico con el que estás iniciando el año."
            : "Un encuentro ágil y enfocado para ordenar una situación puntual, destrabar una decisión concreta o recibir orientación práctica sobre un tema específico de tu momento actual.",
          idealForList: [
            "Tienes una duda o encrucijada puntual hoy.",
            "Necesitas destrabar un tema laboral, vincular o personal.",
            "Buscas orientación práctica y directa.",
          ],
          includesList: seasonal
            ? [
                "Sesión 1 a 1 en vivo con Tamara",
                "Grabación privada de la lectura",
                "Prioridad de agenda desde el 14/01",
              ]
            : [
                "Sesión 1 a 1 en vivo con Tamara",
                "Grabación privada de la lectura",
                "Acceso a tu Espacio de Preparación",
              ],
          ctaLabel: "Reservar Lectura de Claridad",
          ctaHref: buildLecturasV2WhatsAppUrl(
            claridadWhatsappMessage,
            config.whatsappBaseUrl
          ),
        },
        {
          id: "camino-del-alma",
          featured: true,
          badge: seasonal
            ? "SESIÓN PROFUNDA · MAPA 2027"
            : "SESIÓN PROFUNDA · INTEGRAL",
          title: "Lectura de Camino del Alma",
          priceMxn: config.prices.caminoDelAlma.mxn,
          priceUsd: config.prices.caminoDelAlma.usd,
          duration: config.durations.caminoDelAlma,
          durationNote: "Puede dividirse en dos encuentros",
          summary: seasonal
            ? "Una sesión de mayor profundidad para comprender tus movimientos evolutivos de fondo, revisar qué aprendizajes cierran de este ciclo y trazar la dirección de tu 2027 con mayor nitidez."
            : "Una sesión de mayor profundidad para comprender tus movimientos evolutivos de fondo, revisar tus aprendizajes actuales y trazar tu dirección vital con mayor nitidez.",
          idealForList: [
            "Quieres mirar el mapa completo de tu proceso actual.",
            "Buscas comprender patrones repetitivos y propósito.",
            seasonal
              ? "Deseas proyectar tu año con dirección clara."
              : "Deseas proyectar tu próximo ciclo con dirección clara.",
          ],
          includesList: seasonal
            ? [
                "Sesión profunda 1 a 1 en vivo con Tamara",
                "Grabación privada de la lectura",
                "Prioridad de agenda desde el 14/01",
              ]
            : [
                "Sesión profunda 1 a 1 en vivo con Tamara",
                "Grabación privada de la lectura",
                "Acceso a tu Espacio de Preparación",
              ],
          ctaLabel: "Reservar Camino del Alma",
          ctaHref: buildLecturasV2WhatsAppUrl(
            caminoWhatsappMessage,
            config.whatsappBaseUrl
          ),
        },
      ],
      undecidedQuestion:
        "¿No sabes cuál de las dos lecturas elegir para tu momento actual?",
      undecidedCtaLabel: "Escríbenos por WhatsApp y te orientamos en 2 minutos",
      undecidedCtaHref: buildLecturasV2WhatsAppUrl(
        undecidedWhatsappMessage,
        config.whatsappBaseUrl
      ),
    },
    seasonalPrepKit: {
      kicker: "OBSEQUIO DE PREPARACIÓN · CIERRE E INICIO DE AÑO",
      sectionTitle: "¿Cómo te acompañamos hasta tu sesión del 14 de enero?",
      introText:
        "Para acompañar este cierre de 2026 y empezar el 2027 sintonizada antes de nuestro encuentro, al confirmar tu reserva por WhatsApp te compartimos el acceso a tu Espacio de Preparación con nuestro Kit de Cierre e Inicio de Año reunido en un solo lugar:",
      resources: [
        {
          id: "calendario-diciembre",
          kind: "pdf",
          formatLabel: "PDF",
          title: "Calendario de Tránsitos de Diciembre",
          description:
            "Para leer los movimientos energéticos de estas últimas semanas.",
        },
        {
          id: "workbook-cierre-2026",
          kind: "pdf",
          formatLabel: "PDF",
          title: "Workbook de Integración y Cierre 2026",
          description:
            "Ejercicios por escrito para decantar aprendizajes antes de tu sesión.",
        },
        {
          id: "meditacion-integracion",
          kind: "video",
          formatLabel: "Video",
          title: "Meditación de Integración",
          description:
            "Práctica guiada para aquietar la mente y abrir la escucha.",
        },
        {
          id: "guia-transitos-2027",
          kind: "video",
          formatLabel: "Video",
          title: "Guía de Tránsitos 2027",
          description:
            "Mapa general del clima astrológico del año que comienza.",
        },
        {
          id: "mensaje-guias-2027",
          kind: "video",
          formatLabel: "Video",
          title: "Mensaje Canalizado de los Guías para el 2027",
          description:
            "Sintonización previa para ayudarte a formular tus preguntas.",
        },
      ],
      closingNote:
        "Recibes el enlace único directo en tu chat de WhatsApp apenas confirmamos tu transferencia, para que llegues a tu lectura de enero con tus preguntas claras y decantadas.",
      prepPortalRoute: config.prepPortalRoute,
    },
    authorBio: {
      sectionTitle: "Quién te acompaña en tu lectura",
      name: "Tamara Ciriza Sejenovich",
      role: "Fundadora de Akashic Records Community · Lectora de Registros Akáshicos y terapeuta formada en Gestalt",
      bioText:
        "Los Registros Akáshicos llegaron a mi vida a los 17 años, cuando mi forma de entender el mundo era puramente intelectual. Con el tiempo y mi formación terapéutica en Gestalt, comprendí que lo más valioso de una lectura no es recibir respuestas extraordinarias que te alejen de la realidad, sino contar con una herramienta honesta de escucha para tomar decisiones más conscientes en tu vida cotidiana.",
      portraitSrc: "/tamara/tamara6.jpg",
      portraitAlt: "Retrato de Tamara Ciriza Sejenovich",
    },
    faq: {
      sectionTitle: "Preguntas frecuentes",
      sectionSubtitle:
        "Respuestas claras para despejar dudas prácticas antes de escribirnos y elegir tu horario.",
      items: [
        {
          id: "faq-fechas",
          question: seasonal
            ? "¿Cuándo comienzan las sesiones si reservo hoy?"
            : "¿Cómo coordinamos la fecha y el horario de mi sesión?",
          answer: seasonal
            ? "Nuestra agenda de diciembre ya está completa. Las sesiones de esta apertura se realizan en vivo a partir del jueves 14 de enero de 2027, asignando prioridad de horario según el orden de confirmación de reserva."
            : "Al escribirnos por WhatsApp te compartimos los próximos horarios disponibles en la agenda de Tamara para que elijas el que mejor se adapte a tu semana.",
        },
        {
          id: "faq-diferencia",
          question:
            "¿Qué diferencia hay entre la Lectura de Claridad y la de Camino del Alma?",
          answer:
            "La Lectura de Claridad es más breve y está pensada para destrabar una situación puntual o tomar una decisión concreta. La de Camino del Alma es una sesión más extensa y profunda para mirar tu proceso evolutivo general y trazar la dirección de tu año.",
        },
        {
          id: "faq-experiencia",
          question:
            "¿Necesito saber algo de Registros Akáshicos o tener preguntas listas?",
          answer:
            "No necesitas experiencia previa. Tampoco hace falta que tengas todas tus preguntas definidas hoy: al confirmar tu reserva recibirás el acceso a tu Espacio de Preparación para ir ordenando tus inquietudes con calma antes del encuentro.",
        },
        {
          id: "faq-grabacion",
          question: "¿La sesión queda grabada?",
          answer:
            "Sí. Nos encontramos en vivo por videollamada y al finalizar te enviamos la grabación privada para que puedas volver a escucharla y tomar notas a tu ritmo.",
        },
        {
          id: "faq-pago",
          question: "¿Cómo realizo el pago y confirmo mi horario?",
          answer: seasonal
            ? "Al hacer clic en el botón de la lectura que elijas se abrirá nuestro WhatsApp. Allí te compartimos los primeros horarios disponibles desde el 14 de enero y los datos para abonar por transferencia bancaria. Una vez enviado el comprobante, tu turno queda reservado."
            : "Al hacer clic en el botón de la lectura que elijas se abrirá nuestro WhatsApp. Allí te compartimos los horarios disponibles y los datos para abonar por transferencia bancaria. Una vez enviado el comprobante, tu turno queda reservado.",
        },
      ],
    },
    finalCta: {
      title: seasonal
        ? "Reserva tu espacio para iniciar el 2027 con claridad"
        : "Reserva tu espacio para escucharte con claridad",
      subtitle: seasonal
        ? "Escríbenos por WhatsApp para elegir tu horario con prioridad a partir del 14 de enero."
        : "Escríbenos por WhatsApp para elegir el formato y horario que mejor acompañen tu momento.",
      ctaLabel: "Consultar disponibilidad por WhatsApp",
      ctaHref: buildLecturasV2WhatsAppUrl(
        finalBannerWhatsappMessage,
        config.whatsappBaseUrl
      ),
    },
  };
}
