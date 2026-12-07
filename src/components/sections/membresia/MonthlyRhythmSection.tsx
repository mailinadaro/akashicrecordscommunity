import React from "react";
import { Compass, BookOpen, Sunrise, Users, PlayCircle } from "lucide-react";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";
import RichText from "@/components/ui/atoms/RichText";
import {
  MONTHLY_RHYTHM,
  type MonthlyMomentItem,
} from "@/data/almaPresenteData";

function MomentIcon({ name }: { readonly name: MonthlyMomentItem["iconName"] }) {
  const iconClass = "w-5 h-5 text-gold-700 stroke-[1.75]";
  switch (name) {
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "book":
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case "sunrise":
      return <Sunrise className={iconClass} aria-hidden="true" />;
    case "users":
      return <Users className={iconClass} aria-hidden="true" />;
  }
}

export default function MonthlyRhythmSection() {
  return (
    <section
      id="ritmo-mensual"
      aria-labelledby="monthly-rhythm-heading"
      className="relative w-full bg-surface-page text-text-primary py-20 sm:py-24 lg:py-28 border-b border-border-default overflow-x-clip"
    >
      <MembershipRevealWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Encabezado vertical enfocado */}
          <div data-membership-reveal className="max-w-3xl mb-12 sm:mb-14">
            <h2
              id="monthly-rhythm-heading"
              className="type-h2 text-plum-950 mb-4"
            >
              {MONTHLY_RHYTHM.heading}
            </h2>
            <p className="type-lead text-plum-600 max-w-[54ch]">
              <RichText text={MONTHLY_RHYTHM.subtitle} strongClassName="font-semibold text-plum-950" />
            </p>
          </div>

          {/* Grilla 2x2 de los 4 momentos mensuales */}
          <div
            data-membership-stagger
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8"
          >
            {MONTHLY_RHYTHM.moments.map((moment) => (
              <article
                key={moment.numeral}
                data-membership-item
                className="rounded-3xl bg-surface-secondary border border-border-default p-6 sm:p-8 lg:p-9 flex flex-col gap-4 transition-colors duration-200 hover:border-gold-500/50"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="w-11 h-11 rounded-2xl bg-gold-500/10 border border-gold-400/25 flex items-center justify-center shrink-0">
                    <MomentIcon name={moment.iconName} />
                  </div>
                  <span className="type-label text-gold-700 tracking-[0.14em] text-left sm:text-right">
                    {moment.cadence}
                  </span>
                </div>

                <h3 className="type-h3 text-plum-950">
                  {moment.title}
                </h3>

                <p className="type-body text-plum-600 max-w-[46ch]">
                  <RichText text={moment.description} strongClassName="font-semibold text-plum-950" />
                </p>
              </article>
            ))}
          </div>

          {/* Nota operativa de grabaciones y accesibilidad */}
          <div
            data-membership-reveal
            className="rounded-2xl bg-surface-tertiary/75 border border-border-default px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-plum-950 text-gold-200 flex items-center justify-center shrink-0">
              <PlayCircle className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </div>
            <p className="type-body text-plum-600 max-w-[62ch]">
              <RichText text={MONTHLY_RHYTHM.recordingsNote} strongClassName="font-semibold text-plum-950" />
            </p>
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
