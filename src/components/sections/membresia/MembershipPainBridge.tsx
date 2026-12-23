import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Minus, Sparkles } from "lucide-react";
import PainBridgeKinematicWrapper from "@/components/animations/PainBridgeKinematicWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { PAIN_DREAM_CONTRASTS, PAIN_DREAM_INTRO } from "@/data/almaPresenteData";

export default function MembershipPainBridge() {
  return (
    <section
      id="transformacion"
      aria-labelledby="pain-bridge-heading"
      className="relative w-full bg-surface-secondary text-text-primary py-16 sm:py-20 lg:py-24 border-b border-border-default overflow-x-clip"
    >
      <PainBridgeKinematicWrapper>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 1. Encabezado centrado y proporcionado */}
          <div
            data-pain-reveal
            className="max-w-3xl mx-auto text-center mb-10 sm:mb-12"
          >
            <h2
              id="pain-bridge-heading"
              className="type-h2 text-plum-950 mb-3.5"
            >
              {PAIN_DREAM_INTRO.heading}
            </h2>

            <p className="type-lead text-plum-600 max-w-[50ch] mx-auto">
              <RichText
                text={PAIN_DREAM_INTRO.body}
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>

          {/* 2. Las 4 duplas ANTES -> DESPUÉS (tarjeta unificada en <640px, lado a lado desde sm+) */}
          <div className="flex flex-col gap-5">
            {PAIN_DREAM_CONTRASTS.map((row) => (
              <article
                key={row.id}
                data-pain-row
                className="grid grid-cols-1 sm:grid-cols-[minmax(0,5fr)_auto_minmax(0,7fr)] gap-0 sm:gap-4 items-stretch"
              >
                {/* Izquierda (desktop) / Arriba (mobile): ANTES · En soledad */}
                <div className="rounded-t-2xl sm:rounded-3xl bg-surface-tertiary/85 border border-b-0 sm:border-b border-border-default p-4 pb-6 sm:p-6 flex flex-col justify-center gap-2 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-page/85 border border-border-default px-2.5 py-0.5 text-[11px] font-sans uppercase tracking-[0.14em] font-semibold text-plum-600">
                      <Minus className="w-2.5 h-2.5 stroke-[2.5] shrink-0" aria-hidden="true" />
                      <span>Antes</span>
                    </span>
                    <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-plum-600/70 font-semibold">
                      {row.numeral}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl text-plum-950/75 font-normal leading-snug">
                    {row.painTitle}
                  </h3>

                  <p className="type-body text-plum-600 max-w-[44ch] sm:max-w-[34ch]">
                    {row.painDescription}
                  </p>
                </div>

                {/* Conector dorado central: vertical en mobile, horizontal desde tablet/desktop */}
                <div className="flex items-center justify-center -my-3.5 sm:my-0 relative z-10">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface-action-gold text-text-on-gold shadow-sm ring-4 ring-surface-secondary sm:ring-0 flex items-center justify-center shrink-0"
                  >
                    <ArrowDown className="w-4 h-4 stroke-[2.5] sm:hidden" />
                    <ArrowRight className="hidden sm:block w-4 h-4 stroke-[2.5]" />
                  </span>
                </div>

                {/* Derecha (desktop) / Abajo (mobile): DESPUÉS · En Alma Presente con su foto integrada */}
                <div className="rounded-b-2xl sm:rounded-3xl bg-surface-page border border-gold-400/55 shadow-sm overflow-hidden flex flex-col md:flex-row items-stretch min-w-0">
                  {/* Fotografía real (siempre visible y proporcionada) */}
                  <div className="relative w-full h-36 sm:h-32 md:h-auto md:w-44 lg:w-48 md:min-h-[156px] shrink-0 bg-surface-tertiary overflow-hidden">
                    <Image
                      src={row.imageSrc}
                      alt={row.imageAlt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 768px) 46vw, 200px"
                      style={{ objectPosition: row.imagePosition ?? "50% 50%" }}
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent"
                    />
                  </div>

                  {/* Copy protagonista */}
                  <div className="p-4 pt-5 sm:p-5 lg:p-6 flex flex-col justify-center gap-1.5 flex-1 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.14em] font-bold text-gold-700">
                      <Sparkles className="w-3 h-3 text-gold-700 shrink-0" aria-hidden="true" />
                      <span>Después · Alma Presente</span>
                    </span>

                    <h3 className="font-display italic text-xl sm:text-2xl text-plum-950 font-normal leading-snug">
                      {row.dreamTitle}
                    </h3>

                    <p className="type-body text-plum-600 max-w-[44ch] sm:max-w-[38ch]">
                      <RichText
                        text={row.dreamDescription}
                        strongClassName="font-semibold text-plum-950"
                      />
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 3. Cierre editorial centrado */}
          <div
            data-pain-closing
            className="mt-10 sm:mt-12 text-center flex flex-col items-center"
          >
            <div aria-hidden="true" className="w-12 h-[1.5px] bg-gold-700 mb-4" />
            <p className="font-display italic text-xl sm:text-2xl text-plum-950 font-normal leading-snug max-w-[48ch]">
              <RichText
                text={PAIN_DREAM_INTRO.footnote}
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>
        </div>
      </PainBridgeKinematicWrapper>
    </section>
  );
}
