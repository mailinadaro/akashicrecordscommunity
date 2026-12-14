import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import PostPurchaseRevealWrapper from "@/components/animations/PostPurchaseRevealWrapper";
import CirclePresaleThankYou from "@/components/sections/thank-you/templates/CirclePresaleThankYou";
import WebinarThankYou from "@/components/sections/thank-you/templates/WebinarThankYou";
import LeadMagnetThankYou from "@/components/sections/thank-you/templates/LeadMagnetThankYou";
import EvergreenCourseThankYou from "@/components/sections/thank-you/templates/EvergreenCourseThankYou";
import EntreDosCiclosThankYou from "@/components/sections/thank-you/templates/EntreDosCiclosThankYou";
import EntreDosCiclosReplayThankYou from "@/components/sections/thank-you/templates/EntreDosCiclosReplayThankYou";
import { entreDosCiclosConfig } from "@/config/pages/entre-dos-ciclos.config";

interface ThankYouPageProps {
  searchParams: Promise<{
    type?: string;
    plan?: string;
    name?: string;
    nombre?: string;
    email?: string;
    order?: string;
  }>;
}

const METADATA_BY_TYPE: Record<string, { title: string; description: string }> = {
  live: {
    title: "¡Inscripción Confirmada! — Iniciación Akáshica",
    description:
      "Tu lugar para la experiencia en vivo de Iniciación Akáshica está asegurado. Revisa tus accesos y fechas de encuentro.",
  },
  iniciacion: {
    title: "¡Inscripción Confirmada! — Iniciación Akáshica",
    description:
      "Tu lugar para la experiencia en vivo de Iniciación Akáshica está asegurado. Revisa tus accesos y fechas de encuentro.",
  },
  webinar: {
    title: "¡Lugar Reservado para la Masterclass!",
    description:
      "Tu registro al webinar en vivo está confirmado. Agregalo a tu calendario y sumate a la comunidad VIP.",
  },
  "lead-magnet": {
    title: "Descarga tu Recurso Gratuito",
    description:
      "Tu recurso gratuito ya está listo. Revisa tu bandeja de entrada y comenzá tu sintonización hoy mismo.",
  },
  evergreen: {
    title: "¡Bienvenido a la Plataforma!",
    description:
      "Tus credenciales de acceso al curso online están habilitadas. Comenzá tu recorrido a tu propio ritmo.",
  },
  membership: {
    title: "¡Bienvenido a Alma Presente! — Pase Anual",
    description:
      "Tu membresía anual está activa. Ingresá a la comunidad, explora los rituales mensuales y participa de los encuentros.",
  },
  "entre-dos-ciclos":
    entreDosCiclosConfig.mode === "replay"
      ? {
          title: entreDosCiclosConfig.replay.thankYou.metadata.title,
          description: entreDosCiclosConfig.replay.thankYou.metadata.description,
        }
      : {
          title: "¡Falta 1 paso para completar tu registro! | Entre Dos Ciclos",
          description:
            "Tu registro a Entre Dos Ciclos está al 70%. Entra al grupo exclusivo de WhatsApp para completarlo y recibir el acceso al encuentro del 12 de diciembre.",
        },
  "entre-dos-ciclos-replay": {
    title: entreDosCiclosConfig.replay.thankYou.metadata.title,
    description: entreDosCiclosConfig.replay.thankYou.metadata.description,
  },
};

const DEFAULT_METADATA = {
  title: "Confirmación de Registro — Iniciación Akáshica",
  description: "Confirmación de acceso, próximos pasos y detalles de tu experiencia.",
};

export async function generateMetadata({ searchParams }: ThankYouPageProps): Promise<Metadata> {
  const { type } = await searchParams;
  const config = (type && METADATA_BY_TYPE[type]) || DEFAULT_METADATA;
  const path = type ? `/thank-you?type=${encodeURIComponent(type)}` : "/thank-you";

  return buildPageMetadata({
    title: config.title,
    absoluteTitle: true,
    description: config.description,
    path,
    noIndex: true,
  });
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { type, plan, name, nombre, email, order } = await searchParams;
  const userName = name || nombre;
  const normalizedPlan = plan?.trim().toLowerCase();

  switch (type) {
    case "webinar":
      return <WebinarThankYou userEmail={email} />;
    case "lead-magnet":
      return <LeadMagnetThankYou userEmail={email} />;
    case "evergreen":
      return <EvergreenCourseThankYou userEmail={email} orderNumber={order} />;
    case "membership": {
      const variant =
        normalizedPlan === "anual" || normalizedPlan === "annual"
          ? "anual"
          : normalizedPlan === "trimestral" || normalizedPlan === "quarterly"
            ? "trimestral"
            : "general";
      return (
        <PostPurchaseRevealWrapper>
          <CirclePresaleThankYou
            variant={variant}
            userName={userName}
            userEmail={email}
            orderNumber={order}
          />
        </PostPurchaseRevealWrapper>
      );
    }
    case "entre-dos-ciclos":
      return entreDosCiclosConfig.mode === "replay" ? (
        <EntreDosCiclosReplayThankYou userName={userName} userEmail={email} />
      ) : (
        <EntreDosCiclosThankYou userEmail={email} />
      );
    case "entre-dos-ciclos-replay":
      return (
        <EntreDosCiclosReplayThankYou userName={userName} userEmail={email} />
      );
    case "live":
    case "iniciacion":
      return (
        <PostPurchaseRevealWrapper>
          <CirclePresaleThankYou
            variant="iniciacion"
            userName={userName}
            userEmail={email}
            orderNumber={order}
          />
        </PostPurchaseRevealWrapper>
      );
    default:
      redirect("https://www.akashicrecordscommunity.com");
  }
}
