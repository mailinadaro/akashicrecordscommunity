import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";
import PostPurchaseRevealWrapper from "@/components/animations/PostPurchaseRevealWrapper";
import CirclePresaleThankYou, {
  type CirclePresaleVariant,
} from "@/components/sections/thank-you/templates/CirclePresaleThankYou";

interface ThankYouAlmaPresentePageProps {
  readonly searchParams?: Promise<{
    readonly plan?: string;
    readonly name?: string;
    readonly nombre?: string;
    readonly email?: string;
    readonly order?: string;
  }>;
}

function resolveMembershipVariant(plan?: string): CirclePresaleVariant {
  const normalized = plan?.trim().toLowerCase();
  if (normalized === "anual" || normalized === "annual") return "anual";
  if (normalized === "trimestral" || normalized === "quarterly") {
    return "trimestral";
  }
  return "general";
}

export async function generateMetadata({
  searchParams,
}: ThankYouAlmaPresentePageProps): Promise<Metadata> {
  const resolved = searchParams ? await searchParams : undefined;
  const variant = resolveMembershipVariant(resolved?.plan);

  if (variant === "anual") {
    return buildPageMetadata(almaPresenteConfig.onboarding.metadata.annual);
  }
  if (variant === "trimestral") {
    return buildPageMetadata(almaPresenteConfig.onboarding.metadata.quarterly);
  }
  return buildPageMetadata(almaPresenteConfig.onboarding.metadata.general);
}

export default async function ThankYouAlmaPresentePage({
  searchParams,
}: ThankYouAlmaPresentePageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const variant = resolveMembershipVariant(resolved?.plan);
  const userName = resolved?.name || resolved?.nombre;

  return (
    <PostPurchaseRevealWrapper>
      <CirclePresaleThankYou
        variant={variant}
        userName={userName}
        userEmail={resolved?.email}
        orderNumber={resolved?.order}
      />
    </PostPurchaseRevealWrapper>
  );
}
