import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { calendarioLeadMagnetConfig } from "@/config/pages/calendario-lead-magnet.config";
import CalendarioRevealWrapper from "@/components/animations/CalendarioRevealWrapper";
import CalendarioThankYou from "@/components/sections/thank-you/templates/CalendarioThankYou";

export const metadata: Metadata = buildPageMetadata(
  calendarioLeadMagnetConfig.thankYou.metadata
);

interface ThankYouCalendarioPageProps {
  readonly searchParams?: Promise<{
    readonly name?: string;
    readonly nombre?: string;
    readonly email?: string;
  }>;
}

export default async function ThankYouCalendarioPage({
  searchParams,
}: ThankYouCalendarioPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const subscriberName = resolved?.name || resolved?.nombre;

  return (
    <CalendarioRevealWrapper>
      <CalendarioThankYou
        subscriberName={subscriberName}
        subscriberEmail={resolved?.email}
      />
    </CalendarioRevealWrapper>
  );
}
