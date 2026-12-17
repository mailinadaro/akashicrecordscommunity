import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  LECTURAS_PAGE_CONFIG,
  getResolvedLecturasV2Content,
} from "@/config/pages/lecturas-v2.config";
import LecturasV2RevealWrapper from "@/components/animations/LecturasV2RevealWrapper";
import HeroSection from "@/components/sections/lecturas-v2/HeroSection";
import PainDreamBridge from "@/components/sections/lecturas-v2/PainDreamBridge";
import LiveLogisticsBar from "@/components/sections/lecturas-v2/LiveLogisticsBar";
import DualPricingCards from "@/components/sections/lecturas-v2/DualPricingCards";
import SeasonalPrepKitSection from "@/components/sections/lecturas-v2/SeasonalPrepKitSection";
import AuthorAuthorityBio from "@/components/sections/lecturas-v2/AuthorAuthorityBio";
import LecturasV2FaqAccordion from "@/components/sections/lecturas-v2/LecturasV2FaqAccordion";
import FinalCtaBanner from "@/components/sections/lecturas-v2/FinalCtaBanner";

const content = getResolvedLecturasV2Content(LECTURAS_PAGE_CONFIG);

export const metadata: Metadata = buildPageMetadata(content.metadata);

export default function LecturasV2Page() {
  return (
    <div className="w-full flex flex-col items-center justify-start bg-[#FBF9F5] text-[#2D2D2D]">
      <LecturasV2RevealWrapper>
        <HeroSection content={content.hero} />
        <PainDreamBridge content={content.painDreamBridge} />
        <LiveLogisticsBar content={content.liveLogistics} />
        <DualPricingCards content={content.dualPricing} />

        {content.isSeasonalCampaign ? (
          <SeasonalPrepKitSection content={content.seasonalPrepKit} />
        ) : null}

        <AuthorAuthorityBio content={content.authorBio} />
        <LecturasV2FaqAccordion content={content.faq} />
        <FinalCtaBanner content={content.finalCta} />
      </LecturasV2RevealWrapper>
    </div>
  );
}
