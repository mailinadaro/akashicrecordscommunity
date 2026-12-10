import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { calendarioLeadMagnetConfig } from "@/config/pages/calendario-lead-magnet.config";
import CalendarioRevealWrapper from "@/components/animations/CalendarioRevealWrapper";
import CalendarioLandingSection from "@/components/sections/lead-magnet/CalendarioLandingSection";

export const metadata: Metadata = buildPageMetadata(
  calendarioLeadMagnetConfig.metadata
);

export default function CalendarioLeadMagnetPage() {
  return (
    <CalendarioRevealWrapper>
      <CalendarioLandingSection />
    </CalendarioRevealWrapper>
  );
}
