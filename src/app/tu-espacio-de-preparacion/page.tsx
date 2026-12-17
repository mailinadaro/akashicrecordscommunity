import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { lecturasPreparacionConfig } from "@/config/pages/lecturas-preparacion.config";
import HeaderSuccess from "@/components/sections/lecturas-preparacion/HeaderSuccess";
import SessionLogisticsBlock from "@/components/sections/lecturas-preparacion/SessionLogisticsBlock";
import UmbralRitualJourney from "@/components/sections/lecturas-preparacion/UmbralRitualJourney";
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
    <div className="w-full min-h-screen bg-[#FBF9F5] text-[#2D2D2D] flex flex-col items-center">
      {/* 1. HeaderSuccess (Evergreen, subtitle condicional a SHOW_SEASONAL_UMBRAL) */}
      <HeaderSuccess
        badgeText={header.badgeText}
        title={header.title}
        subtitle={activeSubtitle}
        bookmarkNotice={header.bookmarkNotice}
      />

      {/* 2. SessionLogisticsBlock (Evergreen: Zoom + 6 pasos de Tamara + Video primera lectura) */}
      <SessionLogisticsBlock
        zoomCard={zoomCard}
        onboarding={onboarding}
        firstTimeReading={firstTimeReading}
      />

      {/* 3. UmbralRitualJourney (Estacional — condicional a SHOW_SEASONAL_UMBRAL) */}
      {showSeasonalUmbral ? (
        <UmbralRitualJourney journey={umbralJourney} />
      ) : null}

      {/* 4. SupportFooter (Evergreen) */}
      <SupportFooter
        supportTitle={supportFooter.supportTitle}
        whatsappButtonLabel={supportFooter.whatsappButtonLabel}
        whatsappUrl={supportFooter.whatsappUrl}
        copyrightText={supportFooter.copyrightText}
      />
    </div>
  );
}
