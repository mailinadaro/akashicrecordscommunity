import React from "react";
import Image from "next/image";
import { Check, Minus, Sparkles } from "lucide-react";
import RichText from "@/components/ui/atoms/RichText";
import { TransformationKinematicWrapper } from "@/components/animations/TransformationKinematicWrapper";

/* =========================================================================
   SECCIÓN 3A — DÍPTICO FOTOGRÁFICO ANTES / DESPUÉS (100% SERVER COMPONENT)
   ========================================================================= */

export default function TransformationSection({
  id = "transformacion",
  className = "",
}: {
  readonly id?: string;
  readonly className?: string;
}) {
  return (
    <TransformationKinematicWrapper>
      <section
        id={id}
        data-transformation-section
        aria-labelledby="transformation-heading"
        className={`relative w-full bg-surface-page py-20 sm:py-24 lg:py-28 overflow-x-clip border-b border-border-default ${className}`}
      >
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-12">
          {/* 1. ENCABEZADO EDITORIAL CENTRADO Y BREVE */}
          <div
            data-diptych-header
            className="max-w-3xl mx-auto text-center mb-10 sm:mb-12 lg:mb-14"
          >
            <h2
              id="transformation-heading"
              className="type-h2 text-plum-950 mb-4"
            >
              De la curiosidad a tu propia práctica
            </h2>

            <p className="type-lead text-plum-600 max-w-[52ch] mx-auto">
              <RichText
                text="**No necesitas un don especial ni saber canalizar:** necesitas un método claro, guía y espacio para practicar."
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>

          {/* 2. DÍPTICO FOTOGRÁFICO 50/50 (Antes vs Después) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* LÁMINA 1: ANTES */}
            <article
              data-diptych-before
              className="rounded-3xl bg-surface-secondary border border-border-default overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-surface-tertiary">
                <Image
                  src="/comunidad/IMG_8419.jpg"
                  alt="Manos explorando notas y papeles en un momento de búsqueda e introspección"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center grayscale-[60%] contrast-[0.96] brightness-[0.95]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-plum-950/75 via-plum-950/20 to-transparent"
                />
                <div className="absolute bottom-3.5 left-5 sm:left-7 right-5 flex items-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface-page/90 text-plum-950 border border-border-default backdrop-blur-xs px-3.5 py-1 text-[11px] font-sans uppercase tracking-[0.16em] font-semibold">
                    <Minus className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                    <span>Antes</span>
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-4 flex-1">
                <div>
                  <h3 className="type-h3 text-plum-950/85 mb-3">
                    Curiosidad e incertidumbre
                  </h3>

                  <blockquote className="p-4 rounded-2xl bg-surface-tertiary/80 border-l-2 border-plum-600/50 type-body italic text-plum-950/85 mb-4">
                    «Quiero aprender, pero no sé cómo acceder ni reconocer lo que percibo.»
                  </blockquote>

                  <p className="type-body text-plum-600 max-w-[48ch]">
                    Ya conoces el valor de una lectura akáshica y ahora quieres abrir tus propios Registros, explorar tu conexión y desarrollar tu práctica.
                  </p>
                </div>
              </div>
            </article>

            {/* LÁMINA 2: DESPUÉS */}
            <article
              data-diptych-after
              className="rounded-3xl bg-surface-page border-2 border-gold-400/70 overflow-hidden shadow-lg shadow-plum-950/[0.06] flex flex-col"
            >
              <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-surface-tertiary">
                <Image
                  src="/comunidad/IMG_8417.jpg"
                  alt="Mujer escribiendo serenamente en su cuaderno personal en un espacio luminoso"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-[50%_22%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-plum-950/75 via-plum-950/20 to-transparent"
                />
                <div className="absolute bottom-3.5 left-5 sm:left-7 right-5 flex items-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-action-gold text-text-on-gold px-3.5 py-1 text-[11px] font-sans uppercase tracking-[0.16em] font-bold shadow-xs">
                    <Sparkles className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                    <span>Después</span>
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-5 flex-1">
                <div>
                  <h3 className="type-h3 text-plum-950 mb-3">
                    Autonomía y conexión propia
                  </h3>

                  <blockquote className="p-4 rounded-2xl bg-gold-500/10 border-l-2 border-gold-500 type-body italic text-plum-950 mb-4">
                    «Conozco el método, puedo abrir mis Registros y realizar mis primeras lecturas personales.»
                  </blockquote>

                  <p className="type-body text-plum-600 max-w-[48ch]">
                    <RichText
                      text="Cuentas con **un método claro, oraciones sagradas y herramientas de práctica** para comenzar a explorar tus propios Registros con confianza y autonomía."
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-sans text-gold-700 font-semibold pt-4 border-t border-border-default">
                  <Check className="w-4 h-4 text-gold-500 shrink-0" aria-hidden="true" />
                  <span>Método, claridad y confianza en tu propia experiencia.</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </TransformationKinematicWrapper>
  );
}
