import type { TestimonialItem } from "@/components/sections/landing/VideoTestimonials";
import { siteConfig } from "@/config/site.config";
import {
  almaPresenteConfig,
  type AlmaPresentePageConfig,
} from "@/config/pages/alma-presente.config";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";

export interface PainDreamContrast {
  readonly id: string;
  readonly numeral: string;
  readonly painTitle: string;
  readonly painDescription: string;
  readonly dreamTitle: string;
  readonly dreamDescription: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imagePosition?: string;
}

export interface InitiationSpotlightData {
  readonly bonusBadge: string;
  readonly heading: string;
  readonly editionLabel: string;
  readonly datesLine: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly footnote: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface PillarItem {
  readonly numeral: string;
  readonly essenceTag: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imagePosition?: string;
}

export interface MonthlyMomentItem {
  readonly numeral: string;
  readonly iconName: "compass" | "book" | "sunrise" | "users";
  readonly shortLabel: string;
  readonly phaseTag: string;
  readonly cadence: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface CircleScreenItem {
  readonly id: string;
  readonly tabLabel: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface PricingBlock {
  readonly heading: string;
  readonly items: readonly string[];
}

export interface CampaignSpotlightPhoto {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface CampaignSpotlightData {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly datesLabel: string;
  readonly scheduleLabel: string;
  readonly photo: CampaignSpotlightPhoto;
  readonly items: readonly string[];
  readonly disclaimer: string;
}

export interface PricingPlanQuarterly {
  readonly label: string;
  readonly durationBadge: string;
  readonly title: string;
  readonly description: string;
  readonly regularPriceLabel: string;
  readonly priceAmount: string;
  readonly priceUnit: string;
  readonly monthlyEquivalent: string;
  readonly quickSummary: string;
  readonly renewalNote: string;
  readonly includesTitle: string;
  readonly blocks: readonly PricingBlock[];
  readonly transparencyNote: string;
  readonly ctaLabel: string;
  readonly securityNote: string;
}

export interface PricingPlanAnnual {
  readonly floatingBadge: string | null;
  readonly label: string;
  readonly durationBadge: string;
  readonly title: string;
  readonly description: string;
  readonly regularPriceLabel: string;
  readonly priceAmount: string;
  readonly priceUnit: string;
  readonly monthlyEquivalent: string;
  readonly quickSummary: string;
  readonly renewalNote?: string;
  readonly campaignSpotlight: CampaignSpotlightData | null;
  readonly includesTitle: string;
  readonly blocks: readonly PricingBlock[];
  readonly closingNote: string;
  readonly ctaLabel: string;
  readonly securityNote: string;
}

export interface MembershipPricingData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly leadParagraphs: readonly string[];
  readonly startDateLabel: string;
  readonly quarterly: PricingPlanQuarterly;
  readonly annual: PricingPlanAnnual;
}

export interface TamaraChapter {
  readonly id: string;
  readonly label: string;
  readonly paragraphs: readonly string[];
}

export interface FitFilterImage {
  readonly src: string;
  readonly alt: string;
  readonly label: string;
}

export interface FitFilterPoint {
  readonly title: string;
  readonly detail: string;
}

export interface FitFilterData {
  readonly heading: string;
  readonly intro: string;
  readonly yesHeading: string;
  readonly yesImage: FitFilterImage;
  readonly yesItems: readonly FitFilterPoint[];
  readonly noHeading: string;
  readonly noImage: FitFilterImage;
  readonly noItems: readonly FitFilterPoint[];
}

export interface ManifestoBandData {
  readonly statement: string;
  readonly signature: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface MembershipFaqItem {
  readonly id: string;
  readonly category: string;
  readonly question: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  readonly afterBullets?: readonly string[];
}

export const ALMA_PRESENTE_HERO = {
  datesBadge: "Comunidad de acompañamiento personal y espiritual",
  titleLine1: "ALMA PRESENTE",
  titleLogoSrc: "/membresia/AlmaPresentelogo-plum.png",
  titleLogoAlt: "Alma Presente",
  titleLogoWidth: 520,
  titleLogoHeight: 218,
  titleLine2: "Conecta con tu alma y crea una vida más alineada con quien eres",
  subtitlePrimary:
    "Cada mes te acompañaremos con meditaciones en vivo, terapia grupal y herramientas espirituales para escuchar tu sabiduría y lograr que tu vida resuene con quien realmente eres.",
  ctaLabel: "QUIERO SER PARTE DE ALMA PRESENTE",
  ctaHref: "#planes",
  backgroundImage: "/membresia/hero-alma-presente-luz.jpg",
  videoSrc: "/membresia/portadaMembresia.mp4",
} as const;

export const PAIN_DREAM_INTRO = {
  heading: "Sabes lo que te hace bien, pero no logras darle un espacio en tu día a día.",
  body: "No te preocupes, te vamos a acompañar a hacerle un espacio a tu vida emocional y espiritual en tu rutina. **No estás sol@ en esto, junt@s es más fácil.**",
  footnote:
    "Una brújula mensual ligera y viva para sostener tu práctica sin culpa ni contenido acumulado.",
} as const;

export const PAIN_DREAM_CONTRASTS: readonly PainDreamContrast[] = [
  {
    id: "inconstancia",
    numeral: "01",
    painTitle: "Inconstancia con culpa",
    painDescription: "Pasan semanas sin abrir tu libreta ni meditar.",
    dreamTitle: "Ritmo sostenible sin exigencia",
    dreamDescription:
      "Citas claras y breves en tu mes para volver a ti sin presión.",
    imageSrc: "/membresia/MEDITACION/IMG_8417.jpg",
    imageAlt: "Mujer escribiendo en su cuaderno personal en un espacio sereno y luminoso",
    imagePosition: "50% 45%",
  },
  {
    id: "soledad",
    numeral: "02",
    painTitle: "Soledad espiritual",
    painDescription: "Terminas guardando tus procesos internos en silencio.",
    dreamTitle: "Comunidad madura y respetuosa",
    dreamDescription:
      "Un espacio cuidado donde hablan tu mismo lenguaje, sin juicios ni poses.",
    imageSrc: "/membresia/MEDITACION/IMG_8767.jpg",
    imageAlt: "Dos integrantes de la comunidad compartiendo un abrazo cálido y genuino",
    imagePosition: "50% 35%",
  },
  {
    id: "desorientacion",
    numeral: "03",
    painTitle: "Desorientación ante los cambios",
    painDescription: "Sientes el peso de cada ciclo, pero sin claridad para atravesarlo.",
    dreamTitle: "Una brújula mensual clara",
    dreamDescription:
      "Lectura energética y astrológica para saber cuándo impulsar, soltar o descansar.",
    imageSrc: "/membresia/MEDITACION/IMG_8470.jpg",
    imageAlt: "Mujer reflexionando y escribiendo en su cuaderno con serenidad en luz natural",
    imagePosition: "50% 42%",
  },
  {
    id: "sobrepensamiento",
    numeral: "04",
    painTitle: "Duda y sobrepensamiento",
    painDescription: "Mucha teoría en la cabeza y poco espacio para escuchar tu intuición.",
    dreamTitle: "Espiritualidad encarnada",
    dreamDescription:
      "Aterrizar lo que percibes en tus vínculos, límites y decisiones diarias.",
    imageSrc: "/membresia/MEDITACION/IMG_8338.jpg",
    imageAlt: "Dos manos encontrándose suavemente en gesto de presencia y acompañamiento",
    imagePosition: "50% 50%",
  },
];

export function buildInitiationSpotlight(
  config: AlmaPresentePageConfig = almaPresenteConfig
): InitiationSpotlightData {
  const { liveInitiation } = config.campaign;
  const isLiveCampaign = liveInitiation.isAvailable;

  return {
    bonusBadge: isLiveCampaign
      ? "Bonus incluido · 100% bonificado con el Plan Anual"
      : "Incluido en tu membresía",
    heading: "¿Quieres iniciarte en los Registros Akáshicos paso a paso?",
    editionLabel: isLiveCampaign ? liveInitiation.editionLabel : "A tu propio ritmo",
    datesLine: isLiveCampaign
      ? `${liveInitiation.datesLabel} · 3 encuentros en vivo por Zoom`
      : "Curso grabado completo disponible dentro de Circle",
    ctaLabel: "CONOCER LA INICIACIÓN EN DETALLE",
    ctaHref: iniciacionConfig.slug,
    footnote: isLiveCampaign
      ? "Beneficio especial incluido sin costo adicional al elegir el Plan Anual."
      : "Disponible desde tu ingreso en ambas modalidades de membresía.",
    imageSrc: "/tamara/tamara4.jpeg",
    imageAlt:
      "Tamara Ciriza guiando un encuentro de Iniciación en Registros Akáshicos",
  };
}

export const INITIATION_SPOTLIGHT: InitiationSpotlightData =
  buildInitiationSpotlight();

export const MEMBERSHIP_PILLARS = {
  heading: "¿Qué es Alma Presente?",
  intro:
    "Un camino continuo para conectar contigo, comprender lo que vives e integrar tu sabiduría interior en cada elección cotidiana.",
  pillars: [
    {
      numeral: "01",
      essenceTag: "Conectar",
      title: "Volver a escuchar la sabiduría de tu alma",
      description:
        "Aquietar el ruido externo y recuperar la confianza en tu percepción a través de los Registros Akáshicos, la meditación y prácticas conscientes.",
      imageSrc: "/membresia/MEDITACION/0H6A5467.jpg",
      imageAlt: "Integrante en quietud e introspección escuchando su mundo interior",
      imagePosition: "50% 28%",
    },
    {
      numeral: "02",
      essenceTag: "Sintonizar",
      title: "Comprender la energía de cada momento",
      description:
        "Explorar los movimientos astrológicos y espirituales de cada etapa para orientarte y transitar el presente con claridad y conciencia.",
      imageSrc: "/membresia/energiadelmomento.jpg",
      imageAlt: "Reloj clásico sostenido en primer plano simbolizando los ciclos y la sintonía con la energía de cada momento",
      imagePosition: "50% 48%",
    },
    {
      numeral: "03",
      essenceTag: "Integrar",
      title: "Llevar tu conexión a la vida cotidiana",
      description:
        "Transformar cada descubrimiento en experiencia real trabajando sobre tus emociones, tus vínculos, tu cuerpo y tus decisiones en comunidad.",
      imageSrc: "/membresia/MEDITACION/IMG_8327.jpg",
      imageAlt: "Dos personas conectando con presencia y calidez en un espacio luminoso",
      imagePosition: "50% 25%",
    },
  ] as readonly PillarItem[],
  closingLine:
    "Conectar para escucharte. Sintonizar para comprender el momento.",
  closingLineSecond:
    "Integrar para transformar tu manera de habitar la vida.",
} as const;

export const MONTHLY_RHYTHM = {
  heading: "Cómo se vive Alma Presente cada mes",
  subtitle:
    "Un espacio vivo de acompañamiento que te sostiene semana a semana a través de cuatro momentos complementarios para conectar, practicar e integrar en tu vida cotidiana.",
  arcSteps: ["Comprender", "Profundizar", "Practicar", "Integrar"] as readonly string[],
  videoSrc: "/membresia/galaxy-orbit-bg.mp4",
  posterSrc: "/membresia/galaxy-orbit-poster.jpg",
  moments: [
    {
      numeral: "01",
      iconName: "compass",
      shortLabel: "Update",
      phaseTag: "Comprender",
      cadence: "Primera semana · 2 a 2,5 h en vivo",
      title: "Update Akáshico privado con Práctica guiada",
      tagline: "Comprende la energía del momento y conecta con lo que estás viviendo.",
      description:
        "Encuentro en vivo con Tamara para explorar los movimientos astrológicos, la energía disponible y la canalización Akáshica del período, junto con una práctica guiada para orientar tus procesos.",
      imageSrc: "/preparacion/zoom-santuario-mesa.jpg",
      imageAlt: "Espacio cálido con computadora, cuaderno y vela listo para el Update Akáshico en vivo",
    },
    {
      numeral: "02",
      iconName: "book",
      shortLabel: "Workbook",
      phaseTag: "Profundizar",
      cadence: "Tras el Update · PDF a tu ritmo",
      title: "Workbook Mensual",
      tagline: "Lleva la experiencia del mes a tu vida cotidiana.",
      description:
        "Cuaderno descargable que recibes después del Update con ejercicios, preguntas y prácticas concretas para profundizar lo trabajado y llegar al círculo con tu propia experiencia ya transitada.",
      imageSrc: "/preparacion/workbook-hojas-mockup.jpg",
      imageAlt: "Páginas editoriales del Workbook mensual con ejercicios y guía de práctica",
    },
    {
      numeral: "03",
      iconName: "sunrise",
      shortLabel: "Meditación",
      phaseTag: "Practicar",
      cadence: "Todos los jueves · 08:00 h México · 30 min",
      title: "Meditaciones Semanales en Vivo",
      tagline: "Un momento para volver a ti, semana a semana.",
      description:
        "Cada jueves tienes una cita breve en vivo para aquietar la mente, conectar con tu cuerpo, recuperar tu centro y sostener tu práctica espiritual durante todo el mes.",
      imageSrc: "/membresia/MEDITACION/0H6A4110.jpg",
      imageAlt: "Tamara guiando una meditación en vivo en un espacio cálido con vela y cuencos",
    },
    {
      numeral: "04",
      iconName: "users",
      shortLabel: "Círculo",
      phaseTag: "Integrar",
      cadence: "Tercera semana · Mín. 2 h en vivo",
      title: "Círculo de Integración Terapéutica",
      tagline: "Un espacio cuidado para vivir tus procesos acompañada.",
      description:
        "Encuentro grupal en vivo para poner en palabras lo que se movilizó, reconocer patrones y explorar emociones en comunidad mediante Gestalt, meditación y dinámicas vivenciales.",
      imageSrc: "/membresia/MEDITACION/0H6A5828.jpg",
      imageAlt: "Encuentro grupal del Círculo de Integración en comunidad",
    },
  ] as readonly MonthlyMomentItem[],
  libraryExtras: {
    heading: "Además, dentro de tu biblioteca viva encontrarás",
    items: [
      {
        title: "Masterclasses con invitados especiales",
        description:
          "Clases especiales sobre tarot, chamanismo, limpieza energética, numerología y otras herramientas complementarias para enriquecer tu camino.",
      },
      {
        title: "Descuentos especiales con terapeutas",
        description:
          "Beneficios exclusivos con terapeutas y profesionales de confianza de nuestra comunidad.",
      },
    ],
  },
  closingLine:
    "Alma Presente es ese espacio al que puedes volver, una y otra vez, para recordar cómo quieres vivir y mantenerte conectada con ello.",
} as const;

export const CIRCLE_TOUR = {
  heading: "Un espacio propio para vivir Alma Presente",
  subtitle:
    "Todo sucede en nuestra comunidad privada en Circle: tus encuentros, grabaciones y recursos organizados, sin el ruido de las redes sociales.",
  closingNote:
    "Alma Presente te acompaña también entre encuentros, cada vez que necesites volver a una práctica o compartir lo que estás viviendo.",
  screens: [
    {
      id: "home",
      tabLabel: "Tu punto de partida cada mes",
      title: "Todo lo importante, organizado en un solo lugar",
      description:
        "Encuentra el anuncio de cada nuevo período, las novedades, los próximos encuentros y los materiales activos como una brújula clara.",
      imageSrc: "/mockups/CircleHome.jpg",
      imageAlt: "Vista principal de la comunidad Alma Presente en Circle",
    },
    {
      id: "events",
      tabLabel: "Tu agenda de encuentros",
      title: "Siempre sabes cuándo y dónde nos encontramos",
      description:
        "Consulta las fechas de los Updates mensuales, meditaciones semanales y Círculos de Integración, y súmalos directo a tu calendario personal.",
      imageSrc: "/mockups/CircleEvents.jpg",
      imageAlt: "Calendario de eventos en vivo dentro de Circle",
    },
    {
      id: "courses",
      tabLabel: "Tu biblioteca de recursos",
      title: "Todo para aprender, practicar e integrar",
      description:
        "Accede a todas las grabaciones, descarga tus workbooks mensuales, recorre el curso grabado de Iniciación a los Registros Akáshicos y disfruta las Masterclasses con invitados especiales a tu propio ritmo.",
      imageSrc: "/mockups/CircleCourses.jpg",
      imageAlt: "Biblioteca de recursos y cursos en Circle",
    },
    {
      id: "feed",
      tabLabel: "Espacio para compartir lo que vives",
      title: "Conversaciones más allá de los encuentros",
      description:
        "Un entorno cuidado y respetuoso para compartir reflexiones, expresar inquietudes, hacer preguntas y nutrirte de otras experiencias.",
      imageSrc: "/mockups/CircleFeed.jpg",
      imageAlt: "Foro de intercambio comunitario en Circle",
    },
    {
      id: "members",
      tabLabel: "Una comunidad que te acompaña",
      title: "Vínculos genuinos, estés donde estés",
      description:
        "Conecta con personas que recorren un camino de autoconocimiento y crecimiento personal, desde tu computadora o desde la app móvil de Circle.",
      imageSrc: "/mockups/CircleMembers.jpg",
      imageAlt: "Directorio de integrantes de la comunidad en Circle",
    },
  ] as readonly CircleScreenItem[],
} as const;

export const MEMBERSHIP_VIDEO_TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "cora",
    name: "Cora",
    quote:
      "Un espacio de nutrición, acompañamiento y escucha. Tener un grupo de soporte cuando necesitas practicar es lo mejor que hay.",
    videoSrc: "/membresia/testimonios/clips/testiCora-clip.mp4",
    posterSrc: "/membresia/testimonios/poster-cora.jpg",
    objectPosition: "object-center",
    startTime: 0,
  },
  {
    id: "nancy",
    name: "Nancy",
    quote:
      "Este espacio me enseñó a escuchar mi intuición desde lo más profundo de mi alma y a entender el proceso de mis decisiones.",
    videoSrc: "/membresia/testimonios/clips/testiNancy-clip.mp4",
    posterSrc: "/membresia/testimonios/poster-nancy.jpg",
    objectPosition: "object-center",
    startTime: 0,
  },
  {
    id: "marisa",
    name: "Marisa",
    quote:
      "Me dio paz y entendimiento profundo. Cuando atiendes a tu voz interior, las respuestas no pueden ser equivocadas.",
    videoSrc: "/membresia/testimonios/clips/testiMarisa-clip.mp4",
    posterSrc: "/membresia/testimonios/poster-marisa.jpg",
    objectPosition: "object-center",
    startTime: 0,
  },
  {
    id: "ex-alumno",
    name: "Ex alumno de la comunidad",
    quote:
      "Conectar con personas que viven lo mismo te hace sentir en comunidad y te invita a tejer pensamientos con otros.",
    videoSrc: "/membresia/testimonios/clips/testi01-clip.mp4",
    posterSrc: "/membresia/testimonios/poster-testi01.jpg",
    objectPosition: "object-center",
    startTime: 0,
  },
];

export const FIT_FILTER: FitFilterData = {
  heading: "¿Es Alma Presente el espacio adecuado para ti?",
  intro:
    "Para quienes desean profundizar su conexión interior y transitar sus procesos con mayor conciencia y acompañamiento.",
  yesHeading: "Este espacio SÍ es para ti si...",
  yesImage: {
    src: "/membresia/MEDITACION/0H6A5828.jpg",
    alt: "Personas reunidas en círculo compartiendo un encuentro de comunidad y acompañamiento en Alma Presente",
    label: "Presencia y comunidad viva",
  },
  yesItems: [
    {
      title: "Necesitas volver a escucharte",
      detail: "Buscas pausas reales de conexión en medio de la rutina cotidiana.",
    },
    {
      title: "No quieres transitarlo en soledad",
      detail: "Deseas comprender y vivir tus procesos personales en compañía.",
    },
    {
      title: "Te guía la energía de cada ciclo",
      detail: "Buscas orientación consciente para acompañar tus decisiones y cambios.",
    },
    {
      title: "Te cuesta sostener la constancia",
      detail: "Quieres mantener una práctica espiritual viva sin abandonarla por tu cuenta.",
    },
    {
      title: "Buscas espiritualidad en la vida real",
      detail: "Quieres llevar lo aprendido a tus vínculos, límites, cuerpo y día a día.",
    },
    {
      title: "Quieres abrir o recalibrar tu canal",
      detail: "Deseas iniciarte en Registros Akáshicos o profundizar tu práctica actual.",
    },
    {
      title: "Acompañas a otros desde tu profesión",
      detail: "Necesitas un espacio propio donde nutrirte y trabajar tu crecimiento personal.",
    },
  ],
  noHeading: "Este espacio NO es para ti si...",
  noImage: {
    src: "/membresia/MEDITACION/IMG_8419.jpg",
    alt: "Manos sobre un libro abierto y recortes de papel representando el consumo pasivo de información sin integración",
    label: "Solo teoría o inmediatez",
  },
  noItems: [
    {
      title: "Buscas respuestas mágicas o inmediatas",
      detail: "Esperas predicciones infalibles sin involucrarte en tu propio proceso.",
    },
    {
      title: "Esperas que decidan por ti",
      detail: "Buscas que alguien externo te indique exactamente cómo vivir.",
    },
    {
      title: "Buscas una certificación profesional",
      detail: "Es comunidad de acompañamiento personal, no formación para atender consultantes.",
    },
    {
      title: "No puedes reservar momentos de pausa",
      detail: "No tienes interés en dedicar tiempo mensual a la introspección y la práctica.",
    },
    {
      title: "Solo buscas acumular contenido",
      detail: "Quieres consumir teoría o herramientas sin llevarlas a tu vida cotidiana.",
    },
  ],
};

export const MEMBERSHIP_MANIFESTO: ManifestoBandData = {
  statement:
    "Alma Presente no busca que sumes más información a tu vida, sino que encuentres espacios para conectar, experimentar e integrar lo que tu mundo interior tiene para mostrarte.",
  signature: "Alma Presente",
  imageSrc: "/comunidad/IMG_8470.jpg",
  imageAlt: "Espacio sereno de introspección y práctica comunitaria de Alma Presente",
};

export const TAMARA_MEMBERSHIP_BIO = {
  heading: "Hola, soy Tamara Ciriza",
  image: "/tamara/tamara2-frameless.png",
  imageAlt: "Tamara Ciriza con rueda astrológica y grabado de pluma, astróloga y fundadora de Akashic Records Community",
  signatureName: "Tamara Ciriza",
  signatureClosing: "Nos vemos en Alma Presente",
  chapters: [
    {
      id: "recorrido",
      label: "Mi recorrido",
      paragraphs: [
        "Mi camino de conexión espiritual comenzó a los 17 años, cuando los Registros Akáshicos llegaron a mi vida. Desde entonces, he recorrido un camino de búsqueda, aprendizaje y transformación que me llevó a formarme como astróloga y terapeuta Gestalt, y a estudiar herramientas como el tarot y el chamanismo.",
        "Con el tiempo comprendí que conectar con la sabiduría del alma no se trata solamente de recibir mensajes o encontrar respuestas, sino de aprender a escucharnos, comprender nuestros procesos y llevar esa conexión a nuestra manera de vivir, relacionarnos y tomar decisiones.",
        "Hoy acompaño procesos de autoconocimiento y formación de lectores a través de Akashic Records Community, integrando distintas herramientas y perspectivas para que cada persona pueda desarrollar una relación más consciente con su mundo interior.",
      ],
    },
    {
      id: "alma-presente",
      label: "Por qué Alma Presente",
      paragraphs: [
        "Creé Alma Presente porque creo que nuestro camino de crecimiento no termina cuando aprendemos una herramienta o atravesamos una experiencia transformadora. Necesitamos espacios donde continuar explorando, compartir lo que vivimos y encontrar acompañamiento para integrar cada descubrimiento en nuestra vida cotidiana.",
        "Por eso, quiero ofrecerte una comunidad en la que puedas conectar con tu sabiduría interior, sintonizar con la energía de cada momento y transitar tus procesos con mayor conciencia, confianza y compañía.",
        "**Porque tu camino es único y personal, pero no tienes por qué recorrerlo en soledad.**",
      ],
    },
  ] as readonly TamaraChapter[],
  quote:
    "Creo en una espiritualidad que no se queda en las ideas, sino que se expresa en cómo nos escuchamos, cómo elegimos y cómo habitamos nuestra vida cada día.",
} as const;

export function buildPricingData(
  config: AlmaPresentePageConfig = almaPresenteConfig
): MembershipPricingData {
  const { liveInitiation } = config.campaign;
  const startDate = config.schedule.programStartDate;
  const isLiveCampaign = liveInitiation.isAvailable;

  return {
    eyebrow: isLiveCampaign
      ? `${liveInitiation.campaignName} · Modalidades de ingreso`
      : "Modalidades de ingreso",
    heading: "Elige cómo quieres vivir Alma Presente",
    leadParagraphs: [
      "Un espacio de acompañamiento personal y espiritual para conectar con la sabiduría de tu alma, sintonizar con la energía de cada momento e integrar esa conexión en tu vida cotidiana.",
    ],
    startDateLabel: `Inicio oficial: ${startDate}.`,
    quarterly: {
      label: "Membresía Trimestral",
      durationBadge: "Duración: 3 meses",
      title: "Tu espacio de conexión y acompañamiento durante 3 meses",
      description:
        "Una primera etapa para conocer la experiencia de Alma Presente, sostener tus prácticas y comenzar a transitar tus procesos en acompañamiento.",
      regularPriceLabel: "Precio regular: $111 USD",
      priceAmount: "99",
      priceUnit: "USD / cada 3 meses",
      monthlyEquivalent: "Equivale a $33 USD al mes",
      quickSummary: "Tu experiencia mensual + comunidad + curso grabado.",
      renewalNote:
        "Renovación automática trimestral. Puedes cancelar la próxima renovación según las condiciones de tu membresía.",
      includesTitle: "¿Qué incluye?",
      blocks: [
        {
          heading: "1. Tu experiencia mensual durante 3 meses",
          items: [
            "3 Encuentros de Actualización Mensual en vivo, con lectura de la energía del período, movimientos astrológicos, canalización y práctica guiada.",
            "3 Cuadernos de Trabajo en PDF (Workbooks), con ejercicios y propuestas para integrar lo trabajado tras cada Update.",
            "Meditaciones semanales en vivo, todos los jueves a las 08:00 h (horario de México).",
            "3 Encuentros Grupales de Integración, con herramientas de Registros Akáshicos, meditación, Gestalt y visualización.",
          ],
        },
        {
          heading: "2. Tu espacio de comunidad y recursos",
          items: [
            "Curso grabado de Iniciación a los Registros Akáshicos, disponible para aprender o repasar a tu propio ritmo.",
            "Acceso durante 3 meses a la comunidad privada en Circle, desde la web o la aplicación móvil.",
            "Biblioteca de recursos, grabaciones, Masterclasses con invitados especiales (tarot, chamanismo, limpieza energética, numerología) y descuentos especiales con terapeutas.",
          ],
        },
      ],
      transparencyNote: isLiveCampaign
        ? `Esta modalidad incluye el curso grabado de iniciación, pero no incluye la experiencia especial de Iniciación Akáshica en Vivo (${liveInitiation.datesLabel}).`
        : "Esta modalidad incluye el curso grabado de iniciación y todo el acompañamiento mensual durante tus 3 meses activos.",
      ctaLabel: "QUIERO SUMARME A LA MEMBRESÍA TRIMESTRAL",
      securityNote:
        "Pago seguro a través de Circle. Consulta los medios de pago disponibles en tu país.",
    },
    annual: {
      floatingBadge: isLiveCampaign
        ? "Plan Anual · Iniciación en vivo 100% bonificada"
        : null,
      label: "Membresía Anual",
      durationBadge: "Duración: 12 meses",
      title: "Tu año completo de conexión, crecimiento y acompañamiento",
      description:
        "Un recorrido de 12 meses para profundizar tu conexión interior, vivir tus procesos en acompañamiento y llevar la sabiduría de tu alma a tus decisiones y experiencias cotidianas.",
      regularPriceLabel: "Precio regular: $370 USD",
      priceAmount: "324",
      priceUnit: "USD / por 12 meses",
      monthlyEquivalent: "Equivale a $27 USD al mes",
      quickSummary: isLiveCampaign
        ? "Toda la experiencia mensual + comunidad + curso grabado + iniciación en vivo bonificada."
        : "Toda la experiencia mensual + comunidad + curso grabado durante 12 meses.",
      campaignSpotlight: isLiveCampaign
        ? {
            eyebrow: "Regalo incluido · Plan Anual",
            title: "Iniciación Akáshica en Vivo: incluida sin costo adicional",
            description:
              "Una experiencia especial de tres encuentros en vivo con Tamara para iniciar tu canal de Registros Akáshicos o profundizar y recalibrar tu conexión si ya tienes iniciación previa.",
            datesLabel: `Fechas: ${liveInitiation.datesLabel}`,
            scheduleLabel: `${liveInitiation.scheduleLabel} · Zoom`,
            photo: {
              src: "/membresia/iniciacion-akashica-magica.jpg",
              alt: "Tamara Ciriza junto al libro iluminado de Registros Akáshicos bajo un cielo nocturno de constelaciones",
              caption: "Regalo incluido · Iniciación Akáshica en Vivo con Tamara",
            },
            items: [
              `3 encuentros en vivo por Zoom, de ${liveInitiation.scheduleLabel}.`,
              "Manual digital El ABC Akáshico.",
              "Bitácora de acompañamiento de 21 días.",
              "Meditaciones guiadas.",
              "Masterclass Era de Acuario.",
              "Acceso a las grabaciones y materiales durante los 12 meses de tu membresía activa.",
            ],
            disclaimer:
              "Esta experiencia en vivo es un beneficio incluido al inscribirte en el Plan Anual para la próxima edición vigente.",
          }
        : null,
      includesTitle: isLiveCampaign
        ? "¿Qué más incluye tu Pase Anual?"
        : "¿Qué incluye tu Pase Anual?",
      blocks: [
        {
          heading: "1. Tu experiencia mensual durante 12 meses",
          items: [
            "12 Encuentros de Actualización Mensual en vivo, con lectura energética y astrológica, canalización y práctica guiada.",
            "12 Cuadernos de Trabajo en PDF (Workbooks) para integrar cada período en tu vida cotidiana.",
            "Meditaciones semanales en vivo todos los jueves a las 08:00 h (horario de México).",
            "12 Encuentros Grupales de Integración, con herramientas de Registros Akáshicos, meditación, Gestalt y visualización.",
          ],
        },
        {
          heading: "2. Tu espacio de comunidad y recursos",
          items: [
            "Curso grabado de Iniciación a los Registros Akáshicos, disponible desde tu ingreso.",
            "Acceso durante 12 meses a la comunidad privada en Circle, desde la web o la aplicación móvil.",
            "Biblioteca de recursos, grabaciones, Masterclasses con invitados especiales (tarot, chamanismo, limpieza energética, numerología) y descuentos especiales con terapeutas.",
          ],
        },
      ],
      closingNote: isLiveCampaign
        ? "Tu experiencia anual reúne todo lo que necesitas para sostener tu conexión durante el año, con el beneficio especial de participar en la Iniciación Akáshica en Vivo de esta campaña."
        : "Tu experiencia anual reúne todo lo que necesitas para sostener tu práctica y tu conexión en comunidad durante todo el año.",
      ctaLabel: isLiveCampaign
        ? "QUIERO EL PASE ANUAL CON INICIACIÓN EN VIVO"
        : "QUIERO SUMARME A LA MEMBRESÍA ANUAL",
      securityNote:
        "Pago seguro a través de Circle. Consulta los medios de pago disponibles en tu país.",
    },
  };
}

export const PRICING_DATA: MembershipPricingData = buildPricingData();

export function buildMembershipFaqs(
  config: AlmaPresentePageConfig = almaPresenteConfig
): readonly MembershipFaqItem[] {
  const { liveInitiation } = config.campaign;
  const startDate = config.schedule.programStartDate;

  const faq5Paragraphs: readonly string[] = liveInitiation.isAvailable
    ? [
        `La iniciación en vivo se ofrece como una experiencia especial para quienes se inscriben en el ${liveInitiation.includedInPlan} durante determinadas campañas de Alma Presente.`,
        `En la campaña actual (${liveInitiation.campaignName}), los encuentros se realizarán los días ${liveInitiation.datesLabel}, de ${liveInitiation.scheduleLabel}, ${liveInitiation.modality}.`,
        "La experiencia está pensada tanto para quienes desean iniciarse por primera vez como para quienes ya tienen experiencia previa y desean profundizar o recalibrar su canal.",
        `Los encuentros quedan grabados y podrás acceder también a las ${liveInitiation.additionalMaterials}.`,
      ]
    : [
        `La iniciación en vivo se ofrece como una experiencia especial para quienes se inscriben en el ${liveInitiation.includedInPlan} durante determinadas campañas de Alma Presente.`,
        "Actualmente no hay una edición en vivo abierta. Al inscribirte en cualquiera de los planes, accedes de forma permanente al curso grabado de iniciación en Registros Akáshicos dentro de Circle para recorrerlo a tu propio ritmo.",
      ];

  return [
    {
      id: "ap-faq-1",
      category: "Sobre Alma Presente y experiencia previa",
      question: "¿Necesito tener experiencia previa en Registros Akáshicos para sumarme?",
      paragraphs: [
        "No. Alma Presente está abierta tanto a personas que están comenzando su camino de conexión espiritual como a quienes ya tienen experiencia y desean profundizar su práctica, sostener su conexión interior y vivir sus procesos en acompañamiento.",
        `Además, todas las personas que integran la membresía tendrán acceso al curso grabado de iniciación en Registros Akáshicos. El ${liveInitiation.includedInPlan} incluye también una experiencia especial de iniciación en vivo cuando esté disponible en la campaña correspondiente.`,
      ],
    },
    {
      id: "ap-faq-2",
      category: "Sobre Alma Presente y experiencia previa",
      question:
        "¿Es una formación profesional para aprender a leer Registros Akáshicos a otras personas?",
      paragraphs: [
        "No. Alma Presente es una comunidad de acompañamiento personal y espiritual. Su propósito es acompañarte en tu propio proceso, fortalecer tu conexión con la sabiduría de tu alma e integrar herramientas en tu vida cotidiana.",
        "No es una formación profesional ni una certificación para atender consultantes.",
      ],
    },
    {
      id: "ap-faq-3",
      category: "Planes, fechas e iniciación en vivo",
      question: "¿Qué diferencia hay entre el Plan Trimestral y el Plan Anual?",
      paragraphs: [
        "Ambos planes incluyen la experiencia mensual completa de Alma Presente:",
      ],
      bullets: [
        "Encuentro mensual de actualización energética y canalización.",
        "Cuaderno de trabajo (Workbook) con ejercicios y propuestas de integración.",
        "Meditaciones en vivo todos los jueves.",
        "Encuentro grupal de integración.",
        "Acceso a la comunidad privada, biblioteca de Masterclasses con invitados especiales, descuentos con terapeutas y grabaciones.",
        "Curso grabado de iniciación en Registros Akáshicos (beneficio permanente en ambos planes).",
      ],
      afterBullets: [
        `Además, durante determinadas campañas, el ${liveInitiation.includedInPlan} puede incluir una experiencia especial de iniciación akáshica en vivo, con encuentros acompañados por Tamara y materiales específicos.`,
        "Esta experiencia es un beneficio especial y temporal de campaña, y no forma parte de los beneficios permanentes del Plan Anual.",
      ],
    },
    {
      id: "ap-faq-4",
      category: "Planes, fechas e iniciación en vivo",
      question: "¿Cuándo comienzan los encuentros y qué sucede si no puedo asistir en vivo?",
      paragraphs: [
        `La programación de Alma Presente comienza el ${startDate}.`,
        "Los encuentros mensuales, las meditaciones y los espacios de integración se realizan en vivo. Si no puedes participar en algún encuentro, podrás acceder a su grabación a través de Circle.",
      ],
    },
    {
      id: "ap-faq-5",
      category: "Planes, fechas e iniciación en vivo",
      question: "¿Cuándo se realiza la Iniciación Akáshica en Vivo?",
      paragraphs: faq5Paragraphs,
    },
    {
      id: "ap-faq-6",
      category: "Planes, fechas e iniciación en vivo",
      question: "¿Por qué no existe una modalidad de pago mensual?",
      paragraphs: [
        "Alma Presente está diseñada para acompañarte a lo largo de un proceso, no para ofrecer experiencias aisladas. Por eso, puedes elegir entre una membresía trimestral o anual, que te permiten sostener tu práctica, participar en los encuentros e integrar lo trabajado con continuidad.",
      ],
    },
    {
      id: "ap-faq-7",
      category: "Acceso a Circle, pagos y condiciones",
      question: "¿Cómo accedo a Circle una vez que realizo mi inscripción?",
      paragraphs: [
        "El acceso a nuestra comunidad en Circle es inmediato al confirmar tu inscripción: recibes tu correo de bienvenida y puedes ingresar desde hoy mismo con el correo de tu compra (desde computadora o desde la aplicación móvil de Circle) junto con el acceso a nuestro grupo de WhatsApp.",
        `La programación mensual en vivo de Alma Presente comienza oficialmente el ${startDate}, y desde tu ingreso ya podrás explorar el espacio, los recursos de bienvenida y el curso grabado de iniciación.`,
      ],
    },
    {
      id: "ap-faq-8",
      category: "Acceso a Circle, pagos y condiciones",
      question: "¿Qué medios de pago están disponibles?",
      paragraphs: [
        "Los pagos se gestionan de forma segura a través de nuestra plataforma en Circle. Al ingresar al enlace de inscripción del plan que elijas, podrás consultar los medios de pago y las opciones disponibles según tu país.",
      ],
    },
    {
      id: "ap-faq-9",
      category: "Acceso a Circle, pagos y condiciones",
      question: "¿Puedo cancelar la renovación de mi membresía?",
      paragraphs: [
        "Sí. Puedes gestionar la cancelación de la próxima renovación automática desde tu cuenta, siguiendo las condiciones y los plazos establecidos para tu plan.",
        "La cancelación de la renovación no interrumpe el acceso durante el período que ya hayas contratado.",
      ],
    },
    {
      id: "ap-faq-10",
      category: "Acceso a Circle, pagos y condiciones",
      question: "¿Cuál es la política de devolución o garantía?",
      paragraphs: [
        "Alma Presente es una experiencia de acompañamiento grupal que incluye encuentros en vivo, recursos digitales y acceso a una comunidad privada.",
        "Las condiciones de cancelación, devolución y cualquier derecho aplicable se informarán durante el proceso de inscripción, de acuerdo con la normativa vigente en cada país.",
        `Si tienes algún inconveniente técnico con tu acceso, podrás comunicarte con nuestro equipo a través del correo de soporte (${siteConfig.contact.email}).`,
      ],
    },
  ];
}

export const MEMBERSHIP_FAQS: readonly MembershipFaqItem[] = buildMembershipFaqs();

export const FINAL_CTA_DATA = {
  tagline: "Alma Presente · Membresía 2027",
  title: "Tu camino de conexión comienza cuando eliges hacerte presente",
  subtitle:
    "No necesitas tener todas las respuestas. Solo abrir un espacio para escucharte, sostener tu práctica en comunidad e integrarla en tu vida cotidiana.",
  closingLine: "Este puede ser el momento de volver a ti.",
  buttonLabel: "QUIERO UNIRME A ALMA PRESENTE",
  buttonHref: "#planes",
  secondaryButtonLabel: "Consultar por WhatsApp",
  bgImage: "/comunidad/MiniaturasParaYOUTUBE.jpg",
} as const;
