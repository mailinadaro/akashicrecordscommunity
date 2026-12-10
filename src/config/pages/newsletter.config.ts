import type { PageMetadataInput } from "@/lib/seo/metadata";

export type NewsletterBulletIcon = "calendar" | "sparkles" | "compass" | "users";

export interface NewsletterBulletItem {
  readonly id: string;
  readonly icon: NewsletterBulletIcon;
  readonly highlight: string;
  readonly description: string;
}

export interface NewsletterPageConfig {
  readonly slug: string;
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
    readonly footnote: string;
    readonly successTitlePrefix: string;
    readonly successDescription: string;
    readonly successCheckInboxNote: string;
    readonly resetLabel: string;
  };
}

export const newsletterConfig: NewsletterPageConfig = {
  slug: "/newsletter",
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
    footnote: "100% gratuito. Sin spam y puedes darte de baja en un clic.",
    successTitlePrefix: "Ya eres parte de la lista",
    successDescription:
      "Te dimos la bienvenida al newsletter de Akashic Records Community. Muy pronto recibirás nuestras próximas cartas, prácticas y agenda mensual.",
    successCheckInboxNote:
      "Revisa tu bandeja de entrada (o la pestaña de promociones/spam) para confirmar tu correo y asegurarte de recibir cada envío.",
    resetLabel: "Registrar otro correo",
  },
};

export default newsletterConfig;
