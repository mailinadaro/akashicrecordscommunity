/**
 * Global Site Configuration Manifest
 * Brand / Domain Scope ONLY (Single Source of Truth)
 *
 * Per-page / per-funnel configuration (checkouts, campaign dates, page metadata,
 * contextual WhatsApp messages) lives in `src/config/pages/*.config.ts`.
 */

export interface NavMenuItem {
  readonly label: string;
  readonly href: string;
  readonly image?: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export interface LegalLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly brand: {
    readonly name: string;
    readonly legalName: string;
    readonly tagline: string;
    readonly watermark: string;
    readonly description: string;
    readonly logo: {
      readonly src: string;
      readonly alt: string;
      readonly width: number;
      readonly height: number;
    };
  };
  readonly seo: {
    readonly defaultTitle: string;
    readonly titleTemplate: string;
    readonly defaultDescription: string;
    readonly siteUrl: string;
    readonly ogImage: string;
    readonly keywords: readonly string[];
    readonly locale: string;
  };
  readonly contact: {
    readonly email: string;
    readonly phone: string;
    readonly phoneDisplay: string;
    readonly whatsapp: string;
    readonly address: {
      readonly city: string;
      readonly province: string;
      readonly country: string;
    };
  };
  readonly social: readonly SocialLink[];
  readonly legal: readonly LegalLink[];
  readonly credits: {
    readonly author: {
      readonly name: string;
      readonly url: string;
    };
    readonly photography?: {
      readonly name: string;
      readonly url: string;
    };
  };
  readonly navigation: {
    readonly main: readonly NavMenuItem[];
    readonly footer: readonly NavMenuItem[];
  };
  readonly analytics?: {
    readonly ga4PropertyId: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Akashic Records Community",
    legalName: "Akashic Records Community",
    tagline: "Acompañamiento, Formación e Iniciación en Registros Akáshicos",
    watermark: "AKASHIC RECORDS COMMUNITY",
    description:
      "Una Escuela y una Comunidad para concetar con tu alama en familia.",
    logo: {
      src: "/logos/logo1.png",
      alt: "Akashic Records Community",
      width: 150,
      height: 50,
    },
  },
  seo: {
    defaultTitle: "Akashic Records Community - Registros Akáshicos",
    titleTemplate: "%s | Akashic Records Community",
    defaultDescription:
      "Comunidad de acompañamiento personal, espiritual y formación en Registros Akáshicos junto a Tamara Ciriza.",
    siteUrl: (
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://web.akashicrecordscommunity.com"
    ).replace(/\/$/, ""),
    ogImage: "/og/iniciacion-akashica.jpg",
    keywords: [
      "Akashic Records Community",
      "Registros Akáshicos",
      "Iniciación Akáshica",
      "Alma Presente",
      "Lectura de Registros Akáshicos",
      "Tamara Ciriza",
    ],
    locale: "es_MX",
  },
  contact: {
    email: "hola@akashicrecordscommunity.com",
    phone: "+525559465126",
    phoneDisplay: "+52 55 5946 5126",
    whatsapp: "https://wa.me/525559465126",
    address: {
      city: "Tepoztlán",
      province: "Morelos",
      country: "México",
    },
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/akashicrecordscommunity/" },
    { label: "Facebook", href: "https://www.facebook.com/akashicrecordscommunity" },
    { label: "YouTube", href: "https://www.youtube.com/@akashicrecordscommunity" },
    { label: "Spotify", href: "https://open.spotify.com/show/1Y8lvG7EDuPstSoVitWyDs" },
  ],
  legal: [],
  credits: {
    author: {
      name: "Diseño y Desarrollo por: Mailin Adaro",
      url: "https://www.linkedin.com/in/mailinadaro/",
    },
  },
  navigation: {
    main: [],
    footer: [],
  },
  analytics: {
    ga4PropertyId: process.env.GA4_PROPERTY_ID || "",
  },
};

/**
 * Builds a contextual WhatsApp URL derived from the single global phone number
 * in `siteConfig.contact.whatsapp`.
 */
export function buildWhatsAppUrl(message?: string): string {
  if (!message) return siteConfig.contact.whatsapp;
  const separator = siteConfig.contact.whatsapp.includes("?") ? "&" : "?";
  return `${siteConfig.contact.whatsapp}${separator}text=${encodeURIComponent(message)}`;
}

export default siteConfig;
