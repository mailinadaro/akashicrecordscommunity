import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { newsletterConfig } from "@/config/pages/newsletter.config";
import NewsletterRevealWrapper from "@/components/animations/NewsletterRevealWrapper";
import NewsletterLandingSection from "@/components/sections/newsletter/NewsletterLandingSection";

export const metadata: Metadata = buildPageMetadata(newsletterConfig.metadata);

export default function NewsletterPage() {
  return (
    <NewsletterRevealWrapper>
      <NewsletterLandingSection />
    </NewsletterRevealWrapper>
  );
}
