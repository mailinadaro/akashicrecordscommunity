import React from "react";
import Image from "next/image";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import FounderStoryChapters from "@/components/sections/membresia/FounderStoryChapters";
import { TAMARA_MEMBERSHIP_BIO } from "@/data/almaPresenteData";

export default function MembershipFounderSection() {
  const { heading, image, imageAlt, chapters, quote } = TAMARA_MEMBERSHIP_BIO;

  return (
    <section
      id="tamara"
      aria-labelledby="tamara-heading"
      className="relative w-full bg-surface-tertiary/75 text-text-primary lg:h-[100dvh] lg:min-h-[680px] lg:flex lg:items-center py-16 sm:py-20 lg:py-10 border-t border-border-default overflow-x-clip"
    >
      <MembershipRevealWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Columna Izquierda: Titular + 2 capítulos editoriales + Cita siempre visible */}
            <div
              data-membership-reveal
              className="lg:col-span-7 flex flex-col justify-center gap-6 order-2 lg:order-1"
            >
              <h2
                id="tamara-heading"
                className="type-h2 text-plum-950"
              >
                {heading}
              </h2>

              <FounderStoryChapters chapters={chapters} />

              <blockquote className="pt-4 border-t border-border-default/80 border-l-2 border-l-gold-500 pl-4 sm:pl-5 italic text-plum-950 font-display text-lg sm:text-xl leading-snug max-w-[52ch]">
                &ldquo;{quote}&rdquo;
              </blockquote>
            </div>

            {/* Columna Derecha: Retrato editorial de Tamara */}
            <div
              data-membership-reveal
              className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center"
            >
              <div className="relative w-full max-w-[440px] aspect-[4/5] lg:h-[min(74dvh,580px)] lg:w-auto rounded-3xl overflow-hidden shadow-2xl shadow-plum-950/15 border border-border-default/70 bg-surface-secondary">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  style={{ objectPosition: "center 20%" }}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
