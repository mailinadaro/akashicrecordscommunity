import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PainBridgeKinematicWrapper from "@/components/animations/PainBridgeKinematicWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { PAIN_DREAM_CONTRASTS, PAIN_DREAM_INTRO } from "@/data/almaPresenteData";

export default function MembershipPainBridge() {
  const totalLabel = String(PAIN_DREAM_CONTRASTS.length).padStart(2, "0");

  return (
    <section
      id="transformacion"
      aria-labelledby="pain-bridge-heading"
      className="relative w-full bg-surface-secondary text-text-primary border-b border-border-default overflow-x-clip"
    >
      <PainBridgeKinematicWrapper>
        {/* 1. Apertura editorial con aire mental */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 lg:pb-14">
          <div data-pain-reveal className="max-w-3xl">
            <h2
              id="pain-bridge-heading"
              className="type-h2 text-plum-950 mb-4"
            >
              {PAIN_DREAM_INTRO.heading}
            </h2>

            <p className="type-lead text-plum-600 max-w-[48ch]">
              <RichText
                text={PAIN_DREAM_INTRO.body}
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>
        </div>

        {/* 2. Escenario Desktop Sticky 100dvh con Crossfade 1-a-1 */}
        <div
          data-pain-runway
          className="hidden lg:block relative w-full lg:h-[300vh]"
        >
          <div className="lg:sticky lg:top-0 lg:h-[100dvh] lg:flex lg:items-center">
            <div className="w-full max-w-7xl mx-auto px-12">
              <div className="grid grid-cols-12 gap-14 xl:gap-16 items-center">
                {/* Columna Izquierda (7 cols): Lienzo fotográfico con disolvencia cruzada */}
                <div className="col-span-7">
                  <div className="relative w-full h-[min(66dvh,520px)] rounded-3xl overflow-hidden border border-border-default/80 shadow-[0_28px_70px_-24px_rgba(51,30,69,0.22)] bg-surface-tertiary">
                    {PAIN_DREAM_CONTRASTS.map((row, index) => (
                      <div
                        key={row.id}
                        data-pain-photo={index}
                        className="absolute inset-0 will-change-transform"
                        style={{
                          opacity: index === 0 ? 1 : 0,
                          zIndex: index === 0 ? 2 : 1,
                        }}
                      >
                        <div
                          data-pain-photo-img={index}
                          className="relative w-full h-full will-change-transform"
                        >
                          <Image
                            src={row.imageSrc}
                            alt={row.imageAlt}
                            fill
                            sizes="56vw"
                            loading="eager"
                            style={{ objectPosition: row.imagePosition ?? "50% 50%" }}
                            className="object-cover"
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent pointer-events-none"
                        />

                        <div className="absolute bottom-5 left-6 z-10">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-page/90 backdrop-blur-xs text-plum-950 border border-border-default/70 px-3.5 py-1 text-[11px] font-sans tracking-[0.2em] font-semibold">
                            <span>{row.numeral}</span>
                            <span className="text-plum-600/60">/</span>
                            <span className="text-plum-600">{totalLabel}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Columna Derecha (5 cols): Una sola escena activa a la vez + barra dorada scrubbed */}
                <div className="col-span-5 flex flex-col justify-center">
                  <div className="grid grid-cols-1 grid-rows-1 min-h-[300px]">
                    {PAIN_DREAM_CONTRASTS.map((row, index) => (
                      <article
                        key={row.id}
                        data-pain-copy={index}
                        className={`col-start-1 row-start-1 flex flex-col justify-center will-change-transform ${
                          index === 0
                            ? "opacity-100"
                            : "opacity-0 invisible pointer-events-none"
                        }`}
                      >
                        {/* Estado Antes (En soledad) */}
                        <div className="flex flex-col gap-1.5">
                          <span className="type-label text-plum-600/80">
                            En soledad
                          </span>
                          <p className="font-display text-xl xl:text-2xl text-plum-950/65 font-normal leading-snug">
                            {row.painTitle}
                          </p>
                          <p className="type-body text-plum-600/85 max-w-[38ch]">
                            {row.painDescription}
                          </p>
                        </div>

                        {/* Separador dorado animado */}
                        <div
                          data-pain-divider={index}
                          aria-hidden="true"
                          className="my-7 h-[1.5px] w-16 bg-gold-500 origin-left"
                        />

                        {/* Estado Transformación (En Alma Presente) */}
                        <div className="flex flex-col gap-2">
                          <span className="inline-flex items-center gap-2 type-label text-gold-700">
                            <ArrowRight className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
                            <span>En Alma Presente</span>
                          </span>
                          <h3 className="type-h3-stage text-plum-950 mb-1.5">
                            {row.dreamTitle}
                          </h3>
                          <p className="type-body text-plum-600 max-w-[38ch]">
                            <RichText
                              text={row.dreamDescription}
                              strongClassName="font-semibold text-plum-950"
                            />
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Barra de progreso silenciosa sincronizada con el scroll */}
                  <div className="mt-10 pt-5 border-t border-border-default/70 flex flex-col gap-2.5">
                    <div className="relative h-[2px] w-full bg-border-default/70 rounded-full overflow-hidden">
                      <div
                        data-pain-progress-bar
                        className="absolute inset-y-0 left-0 w-full bg-gold-500 origin-left scale-x-25"
                      />
                    </div>
                    <div className="flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.2em] text-plum-600/80 font-semibold">
                      <span>Desliza para recorrer</span>
                      <span>{totalLabel} momentos</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Fallback Mobile / Tablet (< 1024px): Carrusel horizontal táctil sin fatiga vertical */}
        <div className="lg:hidden pb-4 max-w-full">
          <div className="flex gap-4 overflow-x-auto overscroll-x-contain max-w-full snap-x snap-mandatory px-4 sm:px-6 pb-4">
            {PAIN_DREAM_CONTRASTS.map((row) => (
              <article
                key={row.id}
                className="snap-center shrink-0 w-[84vw] max-w-[340px] sm:w-[70vw] sm:max-w-[460px] rounded-3xl bg-surface-page border border-border-default overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] bg-surface-tertiary overflow-hidden">
                  <Image
                    src={row.imageSrc}
                    alt={row.imageAlt}
                    fill
                    sizes="(max-width: 640px) 340px, 460px"
                    style={{ objectPosition: row.imagePosition ?? "50% 50%" }}
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1 rounded-full bg-surface-page/90 backdrop-blur-xs text-plum-950 border border-border-default/70 px-3 py-0.5 type-label">
                    {row.numeral} / {totalLabel}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div className="flex flex-col gap-1">
                    <span className="type-label text-plum-600/80">
                      En soledad
                    </span>
                    <p className="font-display text-lg text-plum-950/70 font-normal leading-snug">
                      {row.painTitle}
                    </p>
                    <p className="type-body text-plum-600/85">
                      {row.painDescription}
                    </p>
                  </div>

                  <div aria-hidden="true" className="h-px w-12 bg-gold-500/80" />

                  <div className="flex flex-col gap-1.5">
                    <span className="inline-flex items-center gap-1.5 type-label text-gold-700">
                      <ArrowRight className="w-3 h-3 text-gold-500" aria-hidden="true" />
                      <span>En Alma Presente</span>
                    </span>
                    <h3 className="type-h3 text-plum-950">
                      {row.dreamTitle}
                    </h3>
                    <p className="type-body text-plum-600">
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

          <p className="px-4 sm:px-6 type-label text-plum-600/80">
            Desliza hacia el costado · {totalLabel} momentos
          </p>
        </div>

        {/* 4. Cierre editorial respirado */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-8 lg:pt-12 pb-20 sm:pb-24 lg:pb-28">
          <div
            data-pain-reveal
            className="border-l-2 border-l-gold-500 pl-5 sm:pl-6 max-w-[54ch]"
          >
            <p className="font-display italic text-xl sm:text-2xl text-plum-950 font-normal leading-snug">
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
