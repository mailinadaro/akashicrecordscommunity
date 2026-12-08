import type { PageMetadataInput } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/config/site.config";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";

export interface IniciacionPageConfig {
  readonly slug: string;
  readonly metadata: PageMetadataInput;
  readonly checkout: {
    readonly standaloneUrl: string;
    readonly annualPassUrl: string;
  };
  readonly whatsappUrl: string;
  readonly schedule: {
    readonly editionLabel: string;
    readonly datesBadge: string;
  };
}

export const iniciacionConfig: IniciacionPageConfig = {
  slug: "/iniciacion",
  metadata: {
    title: "Iniciación Akáshica: El Camino de Regreso a tu Alma | Akashic Records Community",
    absoluteTitle: true,
    description:
      "Formación guiada en vivo de tres semanas para aprender a abrir, leer y cerrar tus propios Registros Akáshicos con método, discernimiento y autonomía. Próxima edición: enero 2027.",
    path: "/iniciacion",
    image: {
      url: "/og/iniciacion-akashica.jpg",
      width: 1280,
      height: 720,
      alt: "Iniciación Akáshica: El Camino de Regreso a tu Alma - Akashic Records Community",
    },
  },
  checkout: {
    standaloneUrl: "https://pay.hotmart.com/K108578931R?bid=1795209625313",
    annualPassUrl: almaPresenteConfig.checkout.annualUrl,
  },
  whatsappUrl: buildWhatsAppUrl(
    "Hola, estoy viendo la página de Iniciación Akáshica y tengo una consulta antes de inscribirme."
  ),
  schedule: {
    editionLabel: "Enero 2027",
    datesBadge: "16, 23 y 30 de enero de 2027 · 10:00 a 13:30 h (horario de México)",
  },
};

export default iniciacionConfig;
