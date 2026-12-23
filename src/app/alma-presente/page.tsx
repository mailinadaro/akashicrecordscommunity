import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";
import RichText from "@/components/ui/atoms/RichText";
import HeroFullWindow from "@/components/sections/landing/HeroFullWindow";
import VideoTestimonials from "@/components/sections/landing/VideoTestimonials";
import FAQAccordion, { type FAQItem } from "@/components/sections/landing/FAQAccordion";
import FinalCTA from "@/components/sections/landing/FinalCTA";
import MembershipPainBridge from "@/components/sections/membresia/MembershipPainBridge";
import InitiationSpotlightSection from "@/components/sections/membresia/InitiationSpotlightSection";
import MembershipPillarsSection from "@/components/sections/membresia/MembershipPillarsSection";
import MonthlyRhythmSection from "@/components/sections/membresia/MonthlyRhythmSection";
import CircleTourSection from "@/components/sections/membresia/CircleTourSection";
import MembershipFitFilter from "@/components/sections/membresia/MembershipFitFilter";
import MembershipManifestoBand from "@/components/sections/membresia/MembershipManifestoBand";
import MembershipFounderSection from "@/components/sections/membresia/MembershipFounderSection";
import MembershipPricingSection from "@/components/sections/membresia/MembershipPricingSection";
import {
  ALMA_PRESENTE_HERO,
  FINAL_CTA_DATA,
  MEMBERSHIP_FAQS,
  MEMBERSHIP_VIDEO_TESTIMONIALS,
} from "@/data/almaPresenteData";

export const metadata: Metadata = buildPageMetadata(almaPresenteConfig.metadata);

export default function AlmaPresentePage() {
  const formattedFaqs: FAQItem[] = MEMBERSHIP_FAQS.map((faq) => ({
    id: faq.id,
    category: faq.category,
    question: faq.question,
    answer: (
      <div className="space-y-3">
        {faq.paragraphs.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} strongClassName="font-semibold text-plum-950" />
          </p>
        ))}

        {faq.bullets && faq.bullets.length > 0 && (
          <ul className="space-y-2 pl-4 list-disc marker:text-gold-600">
            {faq.bullets.map((bullet) => (
              <li key={bullet}>
                <RichText text={bullet} strongClassName="font-semibold text-plum-950" />
              </li>
            ))}
          </ul>
        )}

        {faq.afterBullets?.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} strongClassName="font-semibold text-plum-950" />
          </p>
        ))}
      </div>
    ),
  }));

  return (
    <div className="w-full flex flex-col items-center justify-start">
      {/* 1. Hero Full Window luminoso con fondo translúcido de práctica online en casa y logo oscuro */}
      <HeroFullWindow
        theme="light"
        datesBadge={ALMA_PRESENTE_HERO.datesBadge}
        badgeStyle="editorial"
        titleLine1={ALMA_PRESENTE_HERO.titleLine1}
        titleLogoSrc={ALMA_PRESENTE_HERO.titleLogoSrc}
        titleLogoAlt={ALMA_PRESENTE_HERO.titleLogoAlt}
        titleLogoWidth={ALMA_PRESENTE_HERO.titleLogoWidth}
        titleLogoHeight={ALMA_PRESENTE_HERO.titleLogoHeight}
        titleLine2={ALMA_PRESENTE_HERO.titleLine2}
        allowTitleWrap={true}
        subtitlePrimary={ALMA_PRESENTE_HERO.subtitlePrimary}
        subtitleSecondary=""
        ctaLabel={ALMA_PRESENTE_HERO.ctaLabel}
        ctaHref={ALMA_PRESENTE_HERO.ctaHref}
        videoSrc=""
        backgroundImage={ALMA_PRESENTE_HERO.backgroundImage}
        priority={true}
      />

      {/* 2. Espejo del Dolor y la Transformación */}
      <MembershipPainBridge />



      {/* 4. Qué es Alma Presente y sus 3 Pilares */}
      <MembershipPillarsSection />

      {/* 5. Ritmo Mensual en 4 Momentos */}
      <MonthlyRhythmSection />

      {/* 6. Tour por Circle (Componente independiente con mockup fijo y transiciones por scroll) */}
      <CircleTourSection />

            {/* 3. Sección Protagonista: La Experiencia de Iniciación */}
      <InitiationSpotlightSection />
      {/* 7. Filtro de Idoneidad: ¿Es Alma Presente para ti? */}
      <MembershipFitFilter />

      {/* 7b. Manifiesto Editorial sobre Fotografía Comunitaria */}
      <MembershipManifestoBand />

      {/* 8. Quién te Acompaña: Tamara Ciriza */}
      <MembershipFounderSection />

      
      {/* 9. Testimonios en Video de la Comunidad (banda inmersiva oscura) */}
      <VideoTestimonials
        id="testimonios-membresia"
        eyebrow="Experiencias compartidas"
        titlePrefix="Voces reales de"
        titleHighlight="nuestra comunidad"
        subtitle="Testimonios en primera persona sobre el acompañamiento, la intuición y el valor de transitar este camino en grupo."
        items={MEMBERSHIP_VIDEO_TESTIMONIALS}
        theme="dark"
      />

    

      {/* 9. Comparativa de Planes: Trimestral ($99 USD) vs. Pase Anual ($324 USD) */}
      <MembershipPricingSection />

      {/* 10. Preguntas Frecuentes de la Membresía */}
      <FAQAccordion
        id="faq-alma-presente"
        eyebrow=""
        title="Antes de sumarte, despejemos tus dudas"
        subtitle="Si necesitas orientación o tienes alguna consulta sobre cómo funciona la membresía, las modalidades o tu inscripción, aquí encuentras las respuestas principales."
        cardTitle="¿Dudas sobre qué plan conviene para ti?"
        cardSubtitle="Nuestro equipo te orienta en tiempo real sobre horarios, medios de pago o cómo funciona la comunidad."
        whatsappHref={almaPresenteConfig.whatsappUrl}
        items={formattedFaqs}
        defaultOpenId="ap-faq-1"
        leftEngravingSrc="/grabados antiguos/MiniaturasParaYOUTUBE (8).png"
        rightEngravingSrc="/grabados antiguos/vector mano y pluma.png"
      />

      {/* 11. Cierre Final */}
      <FinalCTA
        tagline={FINAL_CTA_DATA.tagline}
        title={FINAL_CTA_DATA.title}
        subtitle={FINAL_CTA_DATA.subtitle}
        closingLine={FINAL_CTA_DATA.closingLine}
        buttonLabel={FINAL_CTA_DATA.buttonLabel}
        buttonHref={FINAL_CTA_DATA.buttonHref}
        secondaryButtonLabel={FINAL_CTA_DATA.secondaryButtonLabel}
        secondaryButtonHref={almaPresenteConfig.whatsappUrl}
        bgImage={FINAL_CTA_DATA.bgImage}
        textTone="clean-white"
      />
    </div>
  );
}
