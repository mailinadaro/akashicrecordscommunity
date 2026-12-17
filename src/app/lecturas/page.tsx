import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { lecturasConfig } from "@/config/pages/lecturas.config";
import LecturasHeroSection from "@/components/sections/lecturas/LecturasHeroSection";
import LecturasModalitiesSection from "@/components/sections/lecturas/LecturasModalitiesSection";
import LecturasIntroSection from "@/components/sections/lecturas/LecturasIntroSection";
import LecturasTeamSection from "@/components/sections/lecturas/LecturasTeamSection";
import LecturasGiftAndFounderSection from "@/components/sections/lecturas/LecturasGiftAndFounderSection";
import VideoTestimonials from "@/components/sections/landing/VideoTestimonials";
import FAQAccordion, {
  type FAQItem,
} from "@/components/sections/landing/FAQAccordion";

export const metadata: Metadata = buildPageMetadata(lecturasConfig.metadata);

export default function LecturasPage() {
  const faqItems: FAQItem[] = lecturasConfig.faqs.items.map((item) => ({
    id: item.id,
    category: item.category,
    question: item.question,
    answer: item.answer,
  }));

  return (
    <div className="w-full flex flex-col items-center justify-start">
      <LecturasHeroSection />
      <LecturasModalitiesSection />
      <LecturasIntroSection />
      <LecturasTeamSection />
      <LecturasGiftAndFounderSection />

      <VideoTestimonials
        id="testimonios-lecturas"
        eyebrow="Voces de nuestra comunidad"
        titlePrefix="Experiencias reales"
        titleHighlight="con los Registros"
        subtitle="Testimonios en primera persona de quienes caminaron este espacio de escucha y claridad."
        theme="light"
      />

      <FAQAccordion
        id="preguntas-frecuentes"
        eyebrow={lecturasConfig.faqs.eyebrow}
        title={lecturasConfig.faqs.title}
        subtitle={lecturasConfig.faqs.subtitle}
        cardTitle={lecturasConfig.faqs.cardTitle}
        cardSubtitle={lecturasConfig.faqs.cardSubtitle}
        whatsappHref={lecturasConfig.faqs.whatsappHref}
        items={faqItems}
        defaultOpenId="faq-agenda"
      />
    </div>
  );
}
