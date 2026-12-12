import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";
import PostPurchaseRevealWrapper from "@/components/animations/PostPurchaseRevealWrapper";
import CirclePresaleThankYou from "@/components/sections/thank-you/templates/CirclePresaleThankYou";

export const metadata: Metadata = buildPageMetadata(
  almaPresenteConfig.onboarding.metadata.quarterly
);

interface ThankYouAlmaPresenteTrimestralPageProps {
  readonly searchParams?: Promise<{
    readonly name?: string;
    readonly nombre?: string;
    readonly email?: string;
    readonly order?: string;
  }>;
}

export default async function ThankYouAlmaPresenteTrimestralPage({
  searchParams,
}: ThankYouAlmaPresenteTrimestralPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const userName = resolved?.name || resolved?.nombre;

  return (
    <PostPurchaseRevealWrapper>
      <CirclePresaleThankYou
        variant="trimestral"
        userName={userName}
        userEmail={resolved?.email}
        orderNumber={resolved?.order}
      />
    </PostPurchaseRevealWrapper>
  );
}
