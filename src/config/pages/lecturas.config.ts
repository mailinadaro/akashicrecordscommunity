import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";

export type LecturasAgendaMode = "enero-2027" | "evergreen";

/**
 * Single switch to transition `/lecturas` from the January 2027 priority agenda
 * notice to pure evergreen copy without editing JSX components.
 */
export const LECTURAS_AGENDA_MODE: LecturasAgendaMode = "enero-2027";

export interface LecturaModality {
  readonly id: "claridad" | "camino-del-alma";
  readonly badge: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly tools: string;
  readonly duration: string;
  readonly durationNote?: string;
  readonly priceMxn: string;
  readonly priceUsd: string;
  readonly paymentNote: string;
  readonly highlights: readonly string[];
  readonly idealFor: string;
  readonly ctaLabel: string;
  readonly whatsappUrl: string;
  readonly featured?: boolean;
}

export interface LecturaStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface TeamReader {
  readonly id: string;
  readonly name: string;
  readonly specialty: string;
}

export interface LecturaFaq {
  readonly id: string;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
}

export interface LecturasPageConfig {
  readonly agendaMode: LecturasAgendaMode;
  readonly metadata: PageMetadataInput;
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly agendaNoticeSeasonal: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
    readonly secondaryLinkLabel: string;
    readonly secondaryLinkHref: string;
    readonly portraitSrc: string;
    readonly portraitAlt: string;
  };
  readonly modalitiesSection: {
    readonly eyebrow: string;
    readonly title: string;
    readonly intro: string;
    readonly agendaFootnoteSeasonal: string;
    readonly agendaFootnoteEvergreen: string;
    readonly items: readonly LecturaModality[];
    readonly undecidedPrompt: string;
    readonly undecidedCtaLabel: string;
    readonly undecidedWhatsappUrl: string;
  };
  readonly introSection: {
    readonly eyebrow: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly firstTimeVideoTitle: string;
    readonly firstTimeVideoLabel: string;
    readonly firstTimeVideoUrl: string;
    readonly stepsHeading: string;
    readonly steps: readonly LecturaStep[];
  };
  readonly teamSection: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitleSeasonal: string;
    readonly subtitleEvergreen: string;
    readonly duration: string;
    readonly priceMxn: string;
    readonly formatNote: string;
    readonly ctaLabel: string;
    readonly whatsappUrl: string;
    readonly readers: readonly TeamReader[];
  };
  readonly giftCardSection: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly optionsSummary: string;
    readonly ctaLabel: string;
    readonly whatsappUrl: string;
  };
  readonly founderSection: {
    readonly eyebrow: string;
    readonly name: string;
    readonly role: string;
    readonly paragraphs: readonly string[];
    readonly quote: string;
    readonly portraitSrc: string;
    readonly portraitAlt: string;
  };
  readonly faqs: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly cardTitle: string;
    readonly cardSubtitle: string;
    readonly whatsappHref: string;
    readonly items: readonly LecturaFaq[];
  };
}

export const lecturasConfig: LecturasPageConfig = {
  agendaMode: LECTURAS_AGENDA_MODE,
  metadata: {
    title: "Lecturas de Registros Akáshicos 1 a 1 con Tamara Ciriza",
    description:
      "Sesiones individuales en vivo de Registros Akáshicos con Tamara Ciriza y su Equipo de Lectores. Elige entre Sesión de Claridad (3–4 hs) o Sesión Camino del Alma (6–7 hs).",
    path: "/lecturas",
    image: {
      url: "/tamara/tamara8.jpg",
      width: 1200,
      height: 630,
      alt: "Tamara Ciriza — Lecturas de Registros Akáshicos 1 a 1",
    },
  },
  hero: {
    eyebrow: "Sesiones privadas 1 a 1 · Tamara Ciriza & Equipo",
    title:
      "Un espacio sereno para escuchar a tu alma y darle claridad a tu próximo ciclo.",
    subtitle:
      "Encuentros individuales en vivo de Registros Akáshicos: elige entre la Sesión de Claridad —un formato más acotado y específico para tus preguntas actuales— o el recorrido profundo Camino del Alma.",
    agendaNoticeSeasonal:
      "Agenda de diciembre completa · Abierta la reserva con prioridad de horarios a partir del jueves 14 de enero.",
    ctaLabel: "Conocer las modalidades",
    ctaHref: "#modalidades",
    secondaryLinkLabel: "¿Es tu primera lectura?",
    secondaryLinkHref: "#como-funciona",
    portraitSrc: "/tamara/tamara8.jpg",
    portraitAlt: "Tamara Ciriza, directora y lectora de Registros Akáshicos",
  },
  modalitiesSection: {
    eyebrow: "Dos puertas de acompañamiento con Tamara Ciriza",
    title: "Elige la modalidad que resuena con tu momento",
    intro:
      "Cada proceso pide una profundidad distinta. Hoy abrimos dos formatos cuidados: una lectura más breve y enfocada para ordenar tu panorama actual, y un recorrido inmersivo completo por la historia y propósito de tu alma.",
    agendaFootnoteSeasonal:
      "Las reservas confirmadas hoy aseguran prioridad en los primeros horarios de Tamara a partir del 14 de enero (asignados por orden de inscripción).",
    agendaFootnoteEvergreen:
      "Todas las sesiones se realizan online en vivo por Zoom y se coordinan directamente por WhatsApp según disponibilidad.",
    items: [
      {
        id: "claridad",
        badge: "Formato enfocado · Específico",
        name: "Sesión de Claridad",
        tagline:
          "Una lectura más corta y específica para aclarar tu «Big Picture» actual y poner coherencia entre tu vida y tu camino del alma.",
        description:
          "Trae tus preguntas actuales y, junto a tus Registros Akáshicos, el Tarot y la Astrología, miraremos con perspectiva tu momento presente para que tengas una guía clara y aterrizada.",
        tools: "Registros Akáshicos + Tarot + Astrología",
        duration: "3 a 4 horas",
        durationNote: "Encuentro online en vivo por Zoom",
        priceMxn: "$4,800 MXN",
        priceUsd: "240 USD",
        paymentNote: "Disponible a meses · Tarifa en USD fuera de México",
        highlights: [
          "Ideal para preguntas concretas y decisiones presentes",
          "Mirada integrada: Registros Akáshicos, Tarot y Astrología",
          "Espacio para aclarar tu panorama general y ordenar prioridades",
          "Posibilidad de grabar tu encuentro en Zoom",
        ],
        idealFor:
          "Si buscas una sesión más acotada y enfocada en ordenar temas puntuales (laborales, vinculares o de dirección actual) con claridad.",
        ctaLabel: "Consultar por Sesión de Claridad",
        whatsappUrl: buildWhatsAppUrl(
          "Hola, me gustaría consultar por un espacio para la Sesión de Claridad ($4,800 MXN / 240 USD) con Tamara."
        ),
        featured: false,
      },
      {
        id: "camino-del-alma",
        badge: "Recorrido profundo · Integral",
        name: "Sesión Camino del Alma",
        tagline:
          "Un viaje completo por tus Registros Akáshicos para recordar tu esencia, tus vidas pasadas, tu plan de esta vida y el propósito de tu alma.",
        description:
          "Trabajaremos con tus preguntas actuales y, además, haremos un recorrido profundo por el archivo de tu alma para comprender el hilo mayor de tu historia y tu dirección vital.",
        tools: "Recorrido Akáshico Profundo + Preguntas Actuales",
        duration: "6 a 7 horas",
        durationNote: "Se pueden dividir en dos encuentros",
        priceMxn: "$7,000 MXN",
        priceUsd: "350 USD",
        paymentNote: "Disponible a meses · Tarifa en USD fuera de México",
        highlights: [
          "Preguntas actuales + lectura profunda de tu esencia",
          "Exploración de vidas pasadas y aprendizajes del alma",
          "Comprensión de tu plan de esta vida y propósito",
          "Opción de dividir las 6–7 horas en dos encuentros",
        ],
        idealFor:
          "Si sientes el llamado a mirar el mapa completo de tu alma sin prisa, integrando tus preguntas del presente con tu propósito profundo.",
        ctaLabel: "Consultar por Camino del Alma",
        whatsappUrl: buildWhatsAppUrl(
          "Hola, me gustaría consultar por un espacio para la Sesión Camino del Alma ($7,000 MXN / 350 USD) con Tamara."
        ),
        featured: true,
      },
    ],
    undecidedPrompt:
      "¿No tienes claro cuál de las dos modalidades se adapta mejor a tu momento?",
    undecidedCtaLabel: "Escríbenos por WhatsApp y te orientamos",
    undecidedWhatsappUrl: buildWhatsAppUrl(
      "Hola, estoy entre la Sesión de Claridad y Camino del Alma con Tamara y me gustaría orientación para elegir."
    ),
  },
  introSection: {
    eyebrow: "Qué es una lectura y cómo nos encontramos",
    title: "Un encuentro íntimo con la sabiduría de tu alma",
    paragraphs: [
      "Una lectura de Registros Akáshicos no busca adivinar tu futuro ni quitarte autonomía: es un espacio sereno de discernimiento para escuchar qué necesita tu proceso cuando la mente está saturada.",
      "A diferencia de una consulta breve, trabajamos con tiempo real —entre 3 y 7 horas según la modalidad— para que puedas preguntar con honestidad, comprender patrones de fondo y salir con una mirada más clara y amorosa sobre tu camino.",
    ],
    firstTimeVideoTitle: "¿Es tu primera vez en una Lectura de Registros Akáshicos?",
    firstTimeVideoLabel: "Ver video breve: Qué es una lectura",
    firstTimeVideoUrl: "https://youtu.be/h0G1RZ1robE",
    stepsHeading: "Cómo coordinamos tu sesión",
    steps: [
      {
        number: "01",
        title: "Elige tu modalidad y escríbenos",
        description:
          "Toca el botón de la lectura que resuena contigo para escribirnos directo por WhatsApp. Te compartimos las fechas disponibles y las opciones de pago.",
      },
      {
        number: "02",
        title: "Confirmamos tu espacio y preparación",
        description:
          "Al confirmar tu lugar en la agenda te enviamos por WhatsApp el acceso a tu espacio privado de preparación con la sala de Zoom y material para llegar tranquila.",
      },
      {
        number: "03",
        title: "Nos encontramos en vivo 1 a 1",
        description:
          "Nos conectamos por Zoom en el horario acordado, con el tiempo y la privacidad necesarios para habitar tu lectura sin prisa.",
      },
    ],
  },
  teamSection: {
    eyebrow: "Equipo de Lectores Certificados",
    title: "Diferentes canales, el mismo propósito",
    subtitleSeasonal:
      "Nuestro equipo está formado por graduados de la Formación Profesional Escuela de Lectores. Es una excelente opción si buscas disponibilidad en fechas más cercanas —incluso antes del 14 de enero— o prefieres una sesión más breve.",
    subtitleEvergreen:
      "Nuestro equipo está formado por graduados de la Formación Profesional Escuela de Lectores, con distintas disciplinas complementarias y mayor disponibilidad de agenda.",
    duration: "2 a 3 horas · Online en vivo",
    priceMxn: "$3,200 MXN",
    formatNote: "Lectura individual de Registros Akáshicos",
    ctaLabel: "Consultar agenda del Equipo",
    whatsappUrl: buildWhatsAppUrl(
      "Hola, me gustaría consultar disponibilidad para una Lectura de Registros Akáshicos con el Equipo de Lectores ($3,200 MXN)."
    ),
    readers: [
      {
        id: "francisco-valencia",
        name: "Francisco Valencia",
        specialty: "Más de 23 años de experiencia en desarrollo personal.",
      },
      {
        id: "helene-rosner",
        name: "Helene Rosner",
        specialty: "Combina su formación en ciencias e hipnoterapia.",
      },
      {
        id: "josemiel-platz",
        name: "Josemiel Platz",
        specialty:
          "Integra técnicas energéticas, astrología y tarot para una visión integral.",
      },
      {
        id: "sonia-rayek",
        name: "Sonia Rayek",
        specialty:
          "Desde la numerología hasta el Reiki, ofrece una perspectiva holística.",
      },
      {
        id: "alicia-sanabria",
        name: "Alicia Sanabria",
        specialty: "Más de 25 años trabajando con los Registros Akáshicos.",
      },
    ],
  },
  giftCardSection: {
    eyebrow: "Gift Card",
    title: "Regala una experiencia para el alma",
    description:
      "Puedes obsequiar una Sesión de Claridad, una Sesión Camino del Alma o una Lectura con el Equipo a alguien especial. Ideal para cierres de ciclo, inicios de año, cumpleaños o momentos de decisión.",
    optionsSummary:
      "Preparamos tu Gift Card personalizada por WhatsApp para que la persona pueda coordinar su horario a su ritmo.",
    ctaLabel: "Consultar por una Gift Card",
    whatsappUrl: buildWhatsAppUrl(
      "Hola, me gustaría consultar por una Gift Card para regalar una Lectura de Registros Akáshicos."
    ),
  },
  founderSection: {
    eyebrow: "Quién te acompaña",
    name: "Tamara Ciriza",
    role: "Directora y Lectora de Registros Akáshicos",
    paragraphs: [
      "Los Registros Akáshicos aparecieron en mi vida cuando tenía 17 años. Siempre valoré lo intelectual y desde la mente buscaba darle sentido a todo, hasta que comencé a vivir percepciones que me invitaron a abrir un horizonte más amplio.",
      "Hoy me siento profundamente honrada de acompañar procesos individuales y formar lectores en Akashic Records Community, sosteniendo un espacio honesto, cercano y con los pies en la tierra.",
    ],
    quote:
      "Una lectura es un encuentro sagrado con tu alma: un lugar para escuchar con calma y volver a tu propia coherencia.",
    portraitSrc: "/tamara/tamara6.jpg",
    portraitAlt: "Retrato de Tamara Ciriza en espacio luminoso",
  },
  faqs: {
    eyebrow: "Preguntas frecuentes",
    title: "Dudas habituales antes de reservar",
    subtitle:
      "Respuestas claras para que puedas sentir con tranquilidad si este encuentro es para ti.",
    cardTitle: "¿Tienes otra pregunta?",
    cardSubtitle:
      "Escríbenos directamente por WhatsApp y te respondemos de forma personal.",
    whatsappHref: buildWhatsAppUrl(
      "Hola, tengo una consulta sobre las Lecturas de Registros Akáshicos."
    ),
    items: [
      {
        id: "faq-experiencia",
        category: "Preparación",
        question: "¿Necesito saber algo de Registros Akáshicos antes de mi lectura?",
        answer:
          "**No.** No hace falta ninguna experiencia previa. Al confirmar tu reserva te compartimos un espacio privado de preparación con recomendaciones simples para formular tus temas o preguntas.",
      },
      {
        id: "faq-agenda",
        category: "Agenda",
        question: "¿Cómo funciona la agenda de horarios con Tamara?",
        answer:
          "La agenda de diciembre está completa. Quienes reservan ahora aseguran **prioridad en los primeros horarios disponibles a partir del jueves 14 de enero**, asignados por orden de confirmación. Si necesitas una fecha más próxima, también puedes consultar disponibilidad con nuestro **Equipo de Lectores**.",
      },
      {
        id: "faq-duracion",
        category: "Modalidades",
        question: "¿Cómo se organiza la duración en «Camino del Alma» (6–7 horas)?",
        answer:
          "La sesión **Camino del Alma** tiene una duración total de **6 a 7 horas** (con una pausa intermedia para descansar e integrar) y **puede dividirse en dos encuentros** si prefieres vivirla con mayor calma. Si buscas un encuentro más acotado y enfocado en tus preguntas actuales, la **Sesión de Claridad** dura **3 a 4 horas**.",
      },
      {
        id: "faq-grabacion",
        category: "Sesión en vivo",
        question: "¿Se puede grabar la sesión?",
        answer:
          "**Sí.** Te recomendamos preparar un dispositivo o espacio en tu computadora para grabar el encuentro directamente en Zoom. Si no puedes hacerlo, podemos grabarlo por ti (considerando siempre que en grabaciones en la nube pueden ocurrir imprevistos técnicos).",
      },
      {
        id: "faq-pagos",
        category: "Pagos",
        question: "¿Cuáles son los medios de pago y la opción a meses?",
        answer:
          "Coordinamos el pago por WhatsApp mediante transferencia o tarjeta —con opción **disponible a meses** en México— y tarifa internacional en **USD** fuera de México (**240 USD** Sesión de Claridad / **350 USD** Camino del Alma).",
      },
    ],
  },
};
