import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { lecturasPreparacionConfig } from "@/config/pages/lecturas-preparacion.config";
import PreparacionRevealWrapper from "@/components/animations/PreparacionRevealWrapper";
import HeaderSuccess from "@/components/sections/lecturas-preparacion/HeaderSuccess";
import ZoomAccessConcierge from "@/components/sections/lecturas-preparacion/ZoomAccessConcierge";
import UmbralRitualJourney from "@/components/sections/lecturas-preparacion/UmbralRitualJourney";
import PreparationChecklist from "@/components/sections/lecturas-preparacion/PreparationChecklist";
import SessionLogisticsBlock from "@/components/sections/lecturas-preparacion/SessionLogisticsBlock";
import SupportFooter from "@/components/sections/lecturas-preparacion/SupportFooter";

export const metadata: Metadata = buildPageMetadata(
  lecturasPreparacionConfig.metadata
);

export default function TuEspacioDePreparacionPage() {
  const {
    showSeasonalUmbral,
    header,
    zoomCard,
    onboarding,
    firstTimeReading,
    umbralJourney,
    supportFooter,
  } = lecturasPreparacionConfig;

  const activeSubtitle = showSeasonalUmbral
    ? header.subtitleSeasonal
    : header.subtitleEvergreen;

  return (
    <div className="w-full min-h-screen bg-[#FAF6EE] text-[#2B180C] flex flex-col items-center">
      <PreparacionRevealWrapper>
        {/* 1. Hero Santuario 100dvh con Video Flow + 3 Hitos */}
        <HeaderSuccess
          badgeText={header.badgeText}
          title={header.title}
          subtitle={activeSubtitle}
          bookmarkNotice={header.bookmarkNotice}
          timelineSteps={header.timelineSteps}
        />

        {/* 2. Sala Zoom Concierge 100dvh con Visual de Santuario */}
        <ZoomAccessConcierge zoomCard={zoomCard} />

        {/* 3. Ritual de Umbral 100dvh+ con Video Flow Oscuro */}
        {showSeasonalUmbral ? (
          <UmbralRitualJourney journey={umbralJourney} />
        ) : null}

        {/* 4. Checklist Poético Interactivo 100dvh */}
        <PreparationChecklist onboarding={onboarding} />

        {/* 5. ¿Es tu primera lectura? 100dvh */}
        <SessionLogisticsBlock firstTimeReading={firstTimeReading} />

        {/* 6. Coordinación, Reprogramación y Soporte WhatsApp 100dvh */}
        <SupportFooter
          kicker={supportFooter.kicker}
          supportTitle={supportFooter.supportTitle}
          supportDescription={supportFooter.supportDescription}
          whatsappButtonLabel={supportFooter.whatsappButtonLabel}
          whatsappUrl={supportFooter.whatsappUrl}
        />
      </PreparacionRevealWrapper>
    </div>
  );
}
