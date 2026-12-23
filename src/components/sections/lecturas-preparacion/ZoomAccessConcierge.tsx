"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, ExternalLink, Video } from "lucide-react";
import type {
  LecturasPreparacionConfig,
  ZoomAccessLabels,
} from "@/config/pages/lecturas-preparacion.config";

export interface ZoomAccessConciergeProps {
  readonly zoomCard: LecturasPreparacionConfig["zoomCard"];
  readonly labels?: ZoomAccessLabels;
}

const DEFAULT_LABELS: ZoomAccessLabels = {
  imageAlt: "Espacio íntimo preparado para tu sesión por Zoom",
  metaBadges: [
    "Encuentro 1 a 1",
    "Sala exclusiva de Zoom",
    "Cámara encendida",
  ],
  copyLinkLabel: "Copiar enlace",
  copiedLinkLabel: "¡Enlace copiado!",
  meetingIdLabel: "ID de reunión:",
  passcodeLabel: "Código de acceso:",
};

type CopiedField = "url" | "id" | "passcode" | null;

export default function ZoomAccessConcierge({
  zoomCard,
  labels = DEFAULT_LABELS,
}: ZoomAccessConciergeProps) {
  const [copied, setCopied] = useState<CopiedField>(null);

  async function handleCopy(value: string, field: Exclude<CopiedField, null>) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard API unavailable; ignore silently
    }
  }

  return (
    <section
      aria-labelledby="zoom-access-heading"
      className="w-full min-h-[100dvh] flex flex-col justify-center bg-[#F1E8DA] border-y border-[#DFD2BD] py-16 sm:py-24 px-5 sm:px-8"
    >
      <div
        data-prep-reveal
        className="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
      >
        {/* Left column: warm intimate Zoom sanctuary visual */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] lg:aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-sm border border-[#C9B393] shadow-[0_18px_40px_rgba(43,24,12,0.1)]">
            <Image
              src="/preparacion/zoom-santuario-mesa.jpg"
              alt={labels.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right column: editorial Zoom access & frictionless copy */}
        <div className="lg:col-span-7 text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8E611E]">
            {zoomCard.kicker}
          </p>

          <h2
            id="zoom-access-heading"
            className="mt-3 font-display text-3xl sm:text-5xl text-[#2B180C] font-semibold leading-[1.08]"
          >
            {zoomCard.title}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#4E3524]">
            {zoomCard.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#6B4C33] border-y border-[#D8C7AE] py-3">
            <span>{labels.metaBadges[0]}</span>
            <span className="text-[#C9B393]" aria-hidden="true">
              ·
            </span>
            <span>{labels.metaBadges[1]}</span>
            <span className="text-[#C9B393]" aria-hidden="true">
              ·
            </span>
            <span>{labels.metaBadges[2]}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={zoomCard.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm bg-[#2B180C] px-8 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors duration-200 hover:bg-[#462916]"
            >
              <Video className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
              <span>{zoomCard.ctaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => handleCopy(zoomCard.ctaUrl, "url")}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#B89F7D] bg-[#FAF6EE]/80 px-5 py-4 text-xs font-semibold text-[#3B2415] transition-colors hover:border-[#8E611E] hover:bg-[#FAF6EE]"
            >
              {copied === "url" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2E6F40]" aria-hidden="true" />
                  <span>{labels.copiedLinkLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8E611E]" aria-hidden="true" />
                  <span>{labels.copyLinkLabel}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#4E3524]">
            <button
              type="button"
              onClick={() => handleCopy(zoomCard.meetingId, "id")}
              className="inline-flex items-center gap-2 border-b border-[#C9B393] pb-1 transition-colors hover:border-[#8E611E]"
            >
              <span>
                {labels.meetingIdLabel}{" "}
                <strong className="font-semibold text-[#2B180C]">
                  {zoomCard.meetingId}
                </strong>
              </span>
              {copied === "id" ? (
                <Check className="w-3.5 h-3.5 text-[#2E6F40]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#8E611E]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(zoomCard.passcode, "passcode")}
              className="inline-flex items-center gap-2 border-b border-[#C9B393] pb-1 transition-colors hover:border-[#8E611E]"
            >
              <span>
                {labels.passcodeLabel}{" "}
                <strong className="font-semibold text-[#2B180C]">
                  {zoomCard.passcode}
                </strong>
              </span>
              {copied === "passcode" ? (
                <Check className="w-3.5 h-3.5 text-[#2E6F40]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#8E611E]" aria-hidden="true" />
              )}
            </button>
          </div>

          <p className="mt-4 font-display text-lg italic text-[#6B4C33]">
            {zoomCard.microCopy}
          </p>
        </div>
      </div>
    </section>
  );
}
