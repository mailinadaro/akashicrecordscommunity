import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  entreDosCiclosConfig,
  getActiveEntreDosCiclosThankYouMetadata,
} from "@/config/pages/entre-dos-ciclos.config";
import EntreDosCiclosThankYou from "@/components/sections/thank-you/templates/EntreDosCiclosThankYou";
import EntreDosCiclosReplayThankYou from "@/components/sections/thank-you/templates/EntreDosCiclosReplayThankYou";

export const metadata: Metadata = buildPageMetadata(
  getActiveEntreDosCiclosThankYouMetadata()
);

interface ThankYouEntreDosCiclosPageProps {
  searchParams?: Promise<{
    nombre?: string;
    name?: string;
    email?: string;
  }>;
}

export default async function ThankYouEntreDosCiclosPage({
  searchParams,
}: ThankYouEntreDosCiclosPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const userName = resolved?.nombre || resolved?.name;

  if (entreDosCiclosConfig.mode === "replay") {
    return (
      <EntreDosCiclosReplayThankYou
        userName={userName}
        userEmail={resolved?.email}
      />
    );
  }

  return <EntreDosCiclosThankYou userEmail={resolved?.email} />;
}
