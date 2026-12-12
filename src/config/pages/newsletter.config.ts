import type { PageMetadataInput } from "@/lib/seo/metadata";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";

export type NewsletterBulletIcon = "calendar" | "sparkles" | "compass" | "users";

export type MembershipBenefitIcon =
  | "compass"
  | "sunrise"
  | "book"
  | "users"
  | "sparkles"
  | "layers";

export interface NewsletterBulletItem {
  readonly id: string;
  readonly icon: NewsletterBulletIcon;
  readonly highlight: string;
  readonly description: string;
}

export interface MembershipEvergreenBenefit {
  readonly id: string;
  readonly icon: MembershipBenefitIcon;
  readonly title: string;
  readonly summary: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly imagePosition?: string;
  readonly surfaceVariant: "media" | "tinted" | "subtle";
}

export interface NewsletterThankYouConfig {
  readonly slug: string;
  readonly metadata: PageMetadataInput;
  readonly confirmation: {
    readonly eyebrow: string;
    readonly personalizedTitlePrefix: string;
    readonly fallbackTitle: string;
    readonly subtitle: string;
    readonly inboxHeading: string;
    readonly inboxEmailPrefix: string;
    readonly inboxSteps: readonly string[];
    readonly heroImageSrc: string;
    readonly heroImageAlt: string;
  };
  readonly membershipBridge: {
    readonly logoSrc: string;
    readonly logoAlt: string;
    readonly logoWidth: number;
    readonly logoHeight: number;
    readonly heading: string;
    readonly intro: string;
    readonly evergreenNote: string;
    readonly gallery: {
      readonly communityImageSrc: string;
      readonly communityImageAlt: string;
      readonly secondaryImageSrc: string;
      readonly secondaryImageAlt: string;
    };
  };
  readonly benefitsSection: {
    readonly heading: string;
    readonly intro: string;
    readonly items: readonly MembershipEvergreenBenefit[];
  };
  readonly closingBridge: {
    readonly quote: string;
    readonly quoteAuthor: string;
    readonly quoteRole: string;
    readonly modalityNote: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
  };
}

export interface NewsletterPageConfig {
  readonly slug: string;
  readonly thankYouPath: string;
  readonly kitFormId: string;
  readonly metadata: PageMetadataInput;
  readonly hero: {
    readonly kicker: string;
    readonly title: string;
    readonly leadPrefix: string;
    readonly leadEmphasis: string;
    readonly socialProof: string;
    readonly introParagraph: string;
  };
  readonly video: {
    readonly src: string;
    readonly posterSrc: string;
    readonly title: string;
  };
  readonly bullets: readonly NewsletterBulletItem[];
  readonly form: {
    readonly heading: string;
    readonly submitLabel: string;
    readonly submittingLabel: string;
    readonly redirectingLabel: string;
    readonly footnote: string;
    readonly successTitlePrefix: string;
    readonly successDescription: string;
    readonly successCheckInboxNote: string;
    readonly resetLabel: string;
  };
  readonly thankYou: NewsletterThankYouConfig;
}

export const newsletterConfig: NewsletterPageConfig = {
  slug: "/newsletter",
  thankYouPath: "/thank-you/newsletter",
  kitFormId: "10217695",
  metadata: {
    title: "Newsletter | Akashic Records Community",
    absoluteTitle: true,
    description:
      "Únete a la lista privada de más de 6,000 personas de Akashic Records Community. Recibe nuestra agenda mes a mes, prácticas de Registros Akáshicos e invitaciones a encuentros especiales.",
    path: "/newsletter",
    image: {
      url: "/newsletter/poster-newsletter.jpg",
      width: 854,
      height: 480,
      alt: "Newsletter de Akashic Records Community",
    },
  },
  hero: {
    kicker: "Te invito a mi",
    title: "Newsletter",
    leadPrefix: "Únete a mi lista privada, recibe guía y mensajes sobre ",
    leadEmphasis: "Registros Akáshicos, claridad y camino del alma.",
    socialProof:
      "Somos más de 6,000 personas caminando juntas hacia una vida con más conciencia.",
    introParagraph:
      "En mi newsletter comparto nuestra agenda mes a mes, prácticas de conexión, reflexiones y acceso anticipado a encuentros y formaciones de Akashic Records Community.",
  },
  video: {
    src: "/newsletter/VIDEO_HORIZONTAL_CRUDO_NEWSLETTER.mp4",
    posterSrc: "/newsletter/poster-newsletter.jpg",
    title: "Video de invitación al newsletter de Akashic Records Community",
  },
  bullets: [
    {
      id: "agenda",
      icon: "calendar",
      highlight: "Recibe nuestra agenda mes a mes",
      description:
        " con las fechas de encuentros en vivo, meditaciones y ciclos de la comunidad antes que en redes.",
    },
    {
      id: "practicas",
      icon: "sparkles",
      highlight: "Tips, artículos y prácticas guiadas",
      description:
        " sobre Registros Akáshicos, presencia y herramientas concretas para aplicar en tu día a día.",
    },
    {
      id: "eventos",
      icon: "compass",
      highlight: "Invitaciones a eventos y espacios especiales",
      description:
        " que comparto primero con las personas de mi lista privada, incluyendo retiros y nuevas ediciones.",
    },
    {
      id: "comunidad",
      icon: "users",
      highlight: "Conecta con más de 6,000 personas",
      description:
        " que recorren el camino espiritual con claridad, crecimiento y una comunidad real que acompaña.",
    },
  ],
  form: {
    heading: "Súmate a la lista privada",
    submitLabel: "UNIRME AL NEWSLETTER",
    submittingLabel: "UNIÉNDOTE...",
    redirectingLabel: "LLEVÁNDOTE A TU BIENVENIDA...",
    footnote: "100% gratuito. Sin spam y puedes darte de baja en un clic.",
    successTitlePrefix: "Ya eres parte de la lista",
    successDescription:
      "Te dimos la bienvenida al newsletter de Akashic Records Community. Muy pronto recibirás nuestras próximas cartas, prácticas y agenda mensual.",
    successCheckInboxNote:
      "Revisa tu bandeja de entrada (o la pestaña de promociones/spam) para confirmar tu correo y asegurarte de recibir cada envío.",
    resetLabel: "Registrar otro correo",
  },
  thankYou: {
    slug: "/thank-you/newsletter",
    metadata: {
      title: "Bienvenido al Newsletter | Akashic Records Community",
      absoluteTitle: true,
      description:
        "Tu suscripción al newsletter de Akashic Records Community está confirmada. Descubre también Alma Presente, nuestra membresía de acompañamiento personal y espiritual.",
      path: "/thank-you/newsletter",
      image: {
        url: "/og/almaPresente.jpg",
        width: 1280,
        height: 720,
        alt: "Bienvenido al Newsletter y Membresía Alma Presente de Akashic Records Community",
      },
      noIndex: true,
    },
    confirmation: {
      eyebrow: "Suscripción confirmada",
      personalizedTitlePrefix: "Gracias por sumarte,",
      fallbackTitle: "Ya eres parte de nuestra lista privada",
      subtitle:
        "Muy pronto recibirás en tu correo nuestra agenda mensual, prácticas de Registros Akáshicos e invitaciones a encuentros especiales.",
      inboxHeading: "Un pequeño paso para no perderte ningún correo",
      inboxEmailPrefix: "Enviaremos nuestras cartas a",
      inboxSteps: [
        "Revisa tu bandeja de entrada y también las carpetas de Promociones o Spam.",
        "Guarda nuestro correo en tus contactos para recibir cada carta y agenda mensual a tiempo.",
      ],
      heroImageSrc: "/tamara/tamara9.jpg",
      heroImageAlt:
        "Tamara Ciriza, fundadora de Akashic Records Community y Alma Presente",
    },
    membershipBridge: {
      logoSrc: "/membresia/AlmaPresentelogo-trimmed.png",
      logoAlt: "Alma Presente",
      logoWidth: 568,
      logoHeight: 274,
      heading: "Mientras llega nuestro próximo envío, conoce Alma Presente",
      intro:
        "Además del newsletter, existe nuestra **membresía de acompañamiento personal y espiritual**: un espacio vivo durante todo el año para sostener tu práctica en comunidad.",
      evergreenNote:
        "Pensada tanto para quienes dan sus primeros pasos en los Registros Akáshicos como para quienes ya tienen experiencia y desean profundizar sin caminar en soledad.",
      gallery: {
        communityImageSrc: "/membresia/MEDITACION/0H6A5828.jpg",
        communityImageAlt:
          "Integrantes de Alma Presente compartiendo un círculo de encuentro y acompañamiento",
        secondaryImageSrc: "/comunidad/IMG_8327.jpg",
        secondaryImageAlt:
          "Dos integrantes de la comunidad conectando con presencia y calidez en un encuentro",
      },
    },
    benefitsSection: {
      heading: "Qué beneficios encuentras al estar dentro de Alma Presente",
      intro:
        "Un ritmo mensual claro y acompañado para conectar contigo, comprender la energía de cada etapa e integrar lo vivido en tu día a día.",
      items: [
        {
          id: "update-akashico",
          icon: "compass",
          title: "Update Akáshico mensual en vivo",
          summary:
            "Encuentro mensual con Tamara para explorar los **movimientos astrológicos**, la canalización Akáshica del período y una práctica guiada.",
          imageSrc: "/membresia/energiadelmomento.jpg",
          imageAlt:
            "Reloj clásico representando los ciclos y la lectura energética de cada mes",
          imagePosition: "50% 48%",
          surfaceVariant: "media",
        },
        {
          id: "meditaciones-semanales",
          icon: "sunrise",
          title: "Meditaciones semanales en vivo",
          summary:
            "Cada jueves una cita breve en vivo para **aquietar la mente**, volver a tu cuerpo y sostener tu práctica semana a semana.",
          surfaceVariant: "tinted",
        },
        {
          id: "workbook-mensual",
          icon: "book",
          title: "Workbook mensual descargable",
          summary:
            "Cuaderno de trabajo en PDF con **ejercicios y preguntas concretas** para aterrizar lo recibido en tus vínculos y decisiones diarias.",
          surfaceVariant: "subtle",
        },
        {
          id: "circulo-integracion",
          icon: "users",
          title: "Círculo de Integración Terapéutica",
          summary:
            "Espacio grupal cuidado en vivo que integra **Registros Akáshicos, Gestalt y dinámicas vivenciales** para vivir tus procesos acompañada.",
          imageSrc: "/membresia/MEDITACION/IMG_8767.jpg",
          imageAlt:
            "Dos integrantes de la comunidad compartiendo un abrazo cálido y genuino",
          imagePosition: "50% 35%",
          surfaceVariant: "media",
        },
        {
          id: "curso-iniciacion",
          icon: "sparkles",
          title: "Curso grabado de Iniciación Akáshica",
          summary:
            "Beneficio permanente incluido desde tu ingreso para **iniciarte en Registros Akáshicos** o repasar tu práctica a tu propio ritmo.",
          surfaceVariant: "tinted",
        },
        {
          id: "comunidad-circle",
          icon: "layers",
          title: "Comunidad privada en Circle y grabaciones",
          summary:
            "Todos los encuentros, grabaciones y recursos organizados en **web y app móvil**, sin el ruido de las redes sociales.",
          surfaceVariant: "subtle",
        },
      ],
    },
    closingBridge: {
      quote:
        "Tu camino es único y personal, pero no tienes por qué recorrerlo en soledad. Alma Presente es ese espacio al que puedes volver cada mes para recordar cómo quieres vivir.",
      quoteAuthor: "Tamara Ciriza",
      quoteRole: "Fundadora de Akashic Records Community",
      modalityNote:
        "Puedes sumarte en modalidad trimestral o anual y acceder a toda la experiencia mensual, el curso grabado de iniciación y la comunidad privada en Circle.",
      ctaLabel: "CONOCER ALMA PRESENTE",
      ctaHref: almaPresenteConfig.slug,
      secondaryLabel: "Volver al inicio",
      secondaryHref: "/",
    },
  },
};

export default newsletterConfig;
