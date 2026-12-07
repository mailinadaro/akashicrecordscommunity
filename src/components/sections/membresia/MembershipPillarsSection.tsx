import React from "react";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import RichText from "@/components/ui/atoms/RichText";
import PillarsEditorialGallery from "@/components/sections/membresia/PillarsEditorialGallery";
import { MEMBERSHIP_PILLARS } from "@/data/almaPresenteData";

export default function MembershipPillarsSection() {
  return (
    <section
      id="pilares"
      aria-labelledby="pillars-heading"
      className="relative w-full bg-surface-tertiary text-text-primary py-20 sm:py-24 lg:py-28 border-b border-border-default overflow-x-clip"
    >
      <MembershipRevealWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Manifiesto editorial de apertura centrado con aire mental */}
          <div
            data-membership-reveal
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14"
          >
            <h2
              id="pillars-heading"
              className="type-h2 text-plum-950 mb-4"
            >
              {MEMBERSHIP_PILLARS.heading}
            </h2>

            <p className="type-lead text-plum-600 max-w-[54ch] mx-auto">
              <RichText
                text={MEMBERSHIP_PILLARS.intro}
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>

          {/* Galería interactiva de 3 Portales Editoriales Expandibles */}
          <PillarsEditorialGallery pillars={MEMBERSHIP_PILLARS.pillars} />

          {/* Síntesis editorial de cierre */}
          <p
            data-membership-reveal
            className="mt-10 sm:mt-12 text-center font-display italic text-xl sm:text-2xl text-plum-950/90 max-w-3xl mx-auto leading-relaxed"
          >
            <RichText
              text={MEMBERSHIP_PILLARS.closingLine}
              strongClassName="font-semibold text-plum-950 not-italic"
            />
          </p>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
