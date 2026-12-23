import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { lecturasPreparacionEnConfig } from "@/config/pages/lecturas-preparacion-en.config";
import PreparacionRevealWrapper from "@/components/animations/PreparacionRevealWrapper";
import HeaderSuccess from "@/components/sections/lecturas-preparacion/HeaderSuccess";
import ZoomAccessConcierge from "@/components/sections/lecturas-preparacion/ZoomAccessConcierge";
import UmbralRitualJourney from "@/components/sections/lecturas-preparacion/UmbralRitualJourney";
import PreparationChecklist from "@/components/sections/lecturas-preparacion/PreparationChecklist";
import SessionLogisticsBlock from "@/components/sections/lecturas-preparacion/SessionLogisticsBlock";
import SupportFooter from "@/components/sections/lecturas-preparacion/SupportFooter";

export const metadata: Metadata = buildPageMetadata(
  lecturasPreparacionEnConfig.metadata
);

export default function YourPreparationSpacePage() {
  const {
    showSeasonalUmbral,
    showFirstTimeReading = true,
    uiLabels,
    header,
    zoomCard,
    onboarding,
    firstTimeReading,
    umbralJourney,
    supportFooter,
  } = lecturasPreparacionEnConfig;

  const activeSubtitle = showSeasonalUmbral
    ? header.subtitleSeasonal
    : header.subtitleEvergreen;

  return (
    <div
      lang="en"
      className="w-full min-h-screen bg-[#FAF6EE] text-[#2B180C] flex flex-col items-center"
    >
      <PreparacionRevealWrapper>
        {/* 1. Sanctuary Hero 100dvh with ambient Flow video + 3 milestones */}
        <HeaderSuccess
          badgeText={header.badgeText}
          title={header.title}
          subtitle={activeSubtitle}
          bookmarkNotice={header.bookmarkNotice}
          timelineSteps={header.timelineSteps}
        />

        {/* 2. Zoom Access Concierge 100dvh */}
        <ZoomAccessConcierge zoomCard={zoomCard} labels={uiLabels?.zoom} />

        {/* 3. Threshold Ritual Journey 100dvh+ */}
        {showSeasonalUmbral ? (
          <UmbralRitualJourney
            journey={umbralJourney}
            resourceLabels={uiLabels?.resourceCard}
          />
        ) : null}

        {/* 4. Interactive Poetic Checklist 100dvh */}
        <PreparationChecklist
          onboarding={onboarding}
          labels={uiLabels?.checklist}
        />

        {/* 5. Is this your first reading? 100dvh */}
        {showFirstTimeReading ? (
          <SessionLogisticsBlock firstTimeReading={firstTimeReading} />
        ) : null}

        {/* 6. Scheduling, Rescheduling & WhatsApp Support 100dvh */}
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
