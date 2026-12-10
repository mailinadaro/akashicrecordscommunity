import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { newsletterConfig } from "@/config/pages/newsletter.config";
import NewsletterThankYouRevealWrapper from "@/components/animations/NewsletterThankYouRevealWrapper";
import NewsletterThankYou from "@/components/sections/thank-you/templates/NewsletterThankYou";

export const metadata: Metadata = buildPageMetadata(
  newsletterConfig.thankYou.metadata
);

interface ThankYouNewsletterPageProps {
  readonly searchParams?: Promise<{
    readonly nombre?: string;
    readonly email?: string;
  }>;
}

export default async function ThankYouNewsletterPage({
  searchParams,
}: ThankYouNewsletterPageProps) {
  const resolved = searchParams ? await searchParams : undefined;

  return (
    <NewsletterThankYouRevealWrapper>
      <NewsletterThankYou
        subscriberName={resolved?.nombre}
        subscriberEmail={resolved?.email}
      />
    </NewsletterThankYouRevealWrapper>
  );
}
