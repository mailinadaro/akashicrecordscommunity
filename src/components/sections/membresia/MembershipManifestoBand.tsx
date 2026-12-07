import React from "react";
import Image from "next/image";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { MEMBERSHIP_MANIFESTO } from "@/data/almaPresenteData";

export default function MembershipManifestoBand() {
  return (
    <section
      id="esencia-alma-presente"
      aria-label="Esencia de Alma Presente"
      className="relative w-full min-h-[54dvh] sm:min-h-[60dvh] lg:min-h-[66dvh] flex items-center justify-center bg-plum-950 text-white py-20 sm:py-28 lg:py-32 overflow-x-clip border-t border-gold-400/20"
    >
      {/* Fotografía comunitaria de fondo */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Image
          src={MEMBERSHIP_MANIFESTO.imageSrc}
          alt={MEMBERSHIP_MANIFESTO.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-plum-950/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-plum-950/70 via-plum-950/45 to-plum-950/80" />
      </div>

      <MembershipRevealWrapper className="relative z-10">
        <div
          data-membership-reveal
          className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center flex flex-col items-center"
        >
          <div
            aria-hidden="true"
            className="w-14 h-[1.5px] bg-gold-500 mb-7 sm:mb-8"
          />

          <blockquote className="font-display italic text-2xl sm:text-3xl lg:text-[2.5rem] text-white font-normal leading-[1.3] tracking-tight max-w-[34ch] drop-shadow-sm">
            <RichText
              text={MEMBERSHIP_MANIFESTO.statement}
              strongClassName="font-semibold text-gold-200"
            />
          </blockquote>

          <div
            aria-hidden="true"
            className="w-14 h-[1.5px] bg-gold-500/70 mt-7 sm:mt-8 mb-4"
          />

          <span className="type-label text-gold-300">
            {MEMBERSHIP_MANIFESTO.signature}
          </span>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
