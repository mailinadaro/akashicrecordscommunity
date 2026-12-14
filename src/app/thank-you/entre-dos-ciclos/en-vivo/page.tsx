import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { entreDosCiclosConfig } from "@/config/pages/entre-dos-ciclos.config";
import EntreDosCiclosThankYou from "@/components/sections/thank-you/templates/EntreDosCiclosThankYou";

export const metadata: Metadata = buildPageMetadata(
  entreDosCiclosConfig.live.archiveThankYouMetadata
);

interface ThankYouEntreDosCiclosEnVivoPageProps {
  searchParams?: Promise<{
    email?: string;
  }>;
}

export default async function ThankYouEntreDosCiclosEnVivoPage({
  searchParams,
}: ThankYouEntreDosCiclosEnVivoPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  return <EntreDosCiclosThankYou userEmail={resolved?.email} />;
}
