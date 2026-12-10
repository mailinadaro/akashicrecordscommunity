import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { workbookLeadMagnetConfig } from "@/config/pages/workbook-lead-magnet.config";
import CalendarioRevealWrapper from "@/components/animations/CalendarioRevealWrapper";
import WorkbookLandingSection from "@/components/sections/lead-magnet/WorkbookLandingSection";

export const metadata: Metadata = buildPageMetadata(
  workbookLeadMagnetConfig.metadata
);

export default function WorkbookLeadMagnetPage() {
  return (
    <CalendarioRevealWrapper>
      <WorkbookLandingSection />
    </CalendarioRevealWrapper>
  );
}
