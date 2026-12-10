import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { workbookLeadMagnetConfig } from "@/config/pages/workbook-lead-magnet.config";
import CalendarioRevealWrapper from "@/components/animations/CalendarioRevealWrapper";
import WorkbookThankYou from "@/components/sections/thank-you/templates/WorkbookThankYou";

export const metadata: Metadata = buildPageMetadata(
  workbookLeadMagnetConfig.thankYou.metadata
);

interface ThankYouWorkbookPageProps {
  readonly searchParams?: Promise<{
    readonly name?: string;
    readonly nombre?: string;
    readonly email?: string;
  }>;
}

export default async function ThankYouWorkbookPage({
  searchParams,
}: ThankYouWorkbookPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const subscriberName = resolved?.name || resolved?.nombre;

  return (
    <CalendarioRevealWrapper>
      <WorkbookThankYou
        subscriberName={subscriberName}
        subscriberEmail={resolved?.email}
      />
    </CalendarioRevealWrapper>
  );
}
