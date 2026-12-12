import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import PostPurchaseRevealWrapper from "@/components/animations/PostPurchaseRevealWrapper";
import CirclePresaleThankYou from "@/components/sections/thank-you/templates/CirclePresaleThankYou";

export const metadata: Metadata = buildPageMetadata(
  iniciacionConfig.onboarding.thankYouMetadata
);

interface ThankYouIniciacionPageProps {
  readonly searchParams?: Promise<{
    readonly name?: string;
    readonly nombre?: string;
    readonly email?: string;
    readonly order?: string;
  }>;
}

export default async function ThankYouIniciacionPage({
  searchParams,
}: ThankYouIniciacionPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const userName = resolved?.name || resolved?.nombre;

  return (
    <PostPurchaseRevealWrapper>
      <CirclePresaleThankYou
        variant="iniciacion"
        userName={userName}
        userEmail={resolved?.email}
        orderNumber={resolved?.order}
      />
    </PostPurchaseRevealWrapper>
  );
}
