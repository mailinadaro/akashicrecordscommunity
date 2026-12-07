import type { PageMetadataInput } from "@/lib/seo/metadata";

export interface EntreDosCiclosPageConfig {
  readonly slug: string;
  readonly metadata: PageMetadataInput;
  readonly heroMedia: {
    readonly videoSrc: string;
    readonly posterSrc: string;
  };
}

export const entreDosCiclosConfig: EntreDosCiclosPageConfig = {
  slug: "/entre-dos-ciclos",
  metadata: {
    title: "Entre Dos Ciclos - Encuentro Online Gratuito | Akashic Records Community",
    absoluteTitle: true,
    description:
      "Encuentro online gratuito el 12 de diciembre (10:00 a 12:00 hs México). Meditación guiada de integración del 2026, panorama astrológico 2027 y canalización en vivo con Tamara Ciriza.",
    path: "/entre-dos-ciclos",
    image: {
      url: "/og/entre-dos-ciclos2.jpg",
      width: 1200,
      height: 630,
      alt: "Entre Dos Ciclos: Integrar el 2026 y abrirnos con claridad al 2027 - Akashic Records Community",
    },
  },
  heroMedia: {
    videoSrc: "/entre%20ciclos/Crear_video_animado_de_h%C3%A9roe_c135dbfb_1080p.mp4",
    posterSrc: "/entre%20ciclos/Screenshot_2026-11-20_175636.png_b58ab2ce_2K.jpg",
  },
};

export default entreDosCiclosConfig;
