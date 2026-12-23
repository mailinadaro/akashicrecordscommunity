import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import HeroFullWindow from "@/components/sections/landing/HeroFullWindow";
import IdentificationIllustratedSection from "@/components/sections/landing/IdentificationIllustratedSection";
import TransformationSection from "@/components/sections/landing/TransformationSection";
import LearningOutcomesSection from "@/components/sections/landing/LearningOutcomesSection";
import ItinerariesListing from "@/components/sections/landing/ItinerariesListing";
import TwentyOneDaysPracticeSection from "@/components/sections/landing/TwentyOneDaysPracticeSection";
import InitiationDeliverablesSection from "@/components/sections/landing/InitiationDeliverablesSection";
import FounderStory from "@/components/sections/landing/FounderStory";
import VideoTestimonials from "@/components/sections/landing/VideoTestimonials";
import InvestmentSection from "@/components/sections/landing/InvestmentSection";
import FAQAccordion from "@/components/sections/landing/FAQAccordion";
import FinalCTA from "@/components/sections/landing/FinalCTA";

export const metadata: Metadata = buildPageMetadata(iniciacionConfig.metadata);

export default function IniciacionPage() {
  return (
    <div className="w-full flex flex-col items-center justify-start">
      {/* 1. Hero Definitivo (Video Full Window) */}
      <HeroFullWindow
        badgeStyle="editorial"
        titleLogoSrc="/logos/IniciacionLogo-trimmed.png"
        titleLogoAlt="Iniciación Akáshica"
        titleLogoWidth={541}
        titleLogoHeight={230}
        subtitlePrimary="Aprende a abrir, leer y cerrar tus propios Registros Akáshicos en una experiencia guiada en vivo de 3 semanas con método y práctica real."
        subtitleSecondary=""
      />

      {/* 2. Sección de Identificación Ilustrada: ¿Es para ti? */}
      <IdentificationIllustratedSection />

      {/* 3A. Sección de Transformación: Antes y Después (Díptico Fotográfico) */}
      <TransformationSection />

      {/* 3B. Las 6 Capacidades al finalizar la Iniciación */}
      <LearningOutcomesSection />

      {/* 4. Programa Paso a Paso en Fondo Plum (Capítulos I, II y III) */}
      <ItinerariesListing />


      {/* 6. Todo lo que Incluye: 8 Entregables (Escenario Sticky 2 Columnas) */}
      <InitiationDeliverablesSection />

      {/* 7. Tamara — Founder Story */}
      <FounderStory />

      {/* 8. Video Testimonials (banda inmersiva oscura) */}
      <VideoTestimonials theme="dark" />

      {/* 9. Investment Section */}
      <InvestmentSection />

      {/* 10. FAQ Accordion */}
      <FAQAccordion
        whatsappHref={iniciacionConfig.whatsappUrl}
        leftEngravingSrc="/grabados antiguos/MiniaturasParaYOUTUBE (8).png"
        rightEngravingSrc="/grabados antiguos/vector mano y pluma.png"
      />

      {/* 11. Final CTA */}
      <FinalCTA
        secondaryButtonHref={iniciacionConfig.whatsappUrl}
        bgImage="/comunidad/MiniaturasParaYOUTUBE.jpg"
        textTone="clean-white"
      />
    </div>
  );
}
