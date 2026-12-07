import React from "react";
import Image from "next/image";
import { ArrowRight, Minus, Sparkles } from "lucide-react";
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

          {/* 2. Las 4 duplas ANTES -> DESPUÉS siempre lado a lado, apareciendo al scrollear */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {PAIN_DREAM_CONTRASTS.map((row) => (
              <article
                key={row.id}
                data-pain-row
                className="grid grid-cols-2 sm:grid-cols-[minmax(0,5fr)_auto_minmax(0,7fr)] gap-2.5 sm:gap-4 items-stretch"
              >
                {/* Izquierda: ANTES · En soledad */}
                <div className="rounded-2xl sm:rounded-3xl bg-surface-tertiary/85 border border-border-default p-4 sm:p-6 flex flex-col justify-center gap-2 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-page/85 border border-border-default px-2.5 py-0.5 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.14em] font-semibold text-plum-600">
                      <Minus className="w-2.5 h-2.5 stroke-[2.5] shrink-0" aria-hidden="true" />
                      <span>Antes</span>
                    </span>
                    <span className="hidden sm:inline font-sans text-[11px] uppercase tracking-[0.16em] text-plum-600/70 font-semibold">
                      {row.numeral}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-2xl text-plum-950/75 font-normal leading-snug">
                    {row.painTitle}
                  </h3>

                  <p className="font-body text-[13px] sm:text-sm text-plum-600 font-light leading-relaxed max-w-[34ch]">
                    {row.painDescription}
                  </p>
                </div>

                {/* Conector dorado central (tablet y desktop) */}
                <div className="hidden sm:flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-gold-500 text-plum-950 shadow-xs flex items-center justify-center shrink-0"
                  >
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </div>

                {/* Derecha: DESPUÉS · En Alma Presente con su foto integrada */}
                <div className="rounded-2xl sm:rounded-3xl bg-surface-page border border-gold-400/55 shadow-sm overflow-hidden flex flex-col md:flex-row items-stretch min-w-0">
                  {/* Fotografía real (siempre visible y proporcionada) */}
                  <div className="relative w-full h-24 sm:h-32 md:h-auto md:w-44 lg:w-48 md:min-h-[156px] shrink-0 bg-surface-tertiary overflow-hidden">
                    <Image
                      src={row.imageSrc}
                      alt={row.imageAlt}
                      fill
                      sizes="(max-width: 768px) 46vw, 200px"
                      style={{ objectPosition: row.imagePosition ?? "50% 50%" }}
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent"
                    />
                  </div>

                  {/* Copy protagonista */}
                  <div className="p-4 sm:p-5 lg:p-6 flex flex-col justify-center gap-1.5 flex-1 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.14em] font-bold text-gold-700">
                      <Sparkles className="w-3 h-3 text-gold-500 shrink-0" aria-hidden="true" />
                      <span>Después · Alma Presente</span>
                    </span>

                    <h3 className="font-display italic text-lg sm:text-2xl text-plum-950 font-normal leading-snug">
                      {row.dreamTitle}
                    </h3>

                    <p className="font-body text-[13px] sm:text-sm text-plum-600 font-light leading-relaxed max-w-[38ch]">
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
            <div aria-hidden="true" className="w-12 h-[1.5px] bg-gold-500 mb-4" />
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
