import { Sparkles } from "lucide-react";
import type { LecturasPreparacionConfig } from "@/config/pages/lecturas-preparacion.config";
import ResourceCard from "./ResourceCard";

export interface UmbralRitualJourneyProps {
  readonly journey: LecturasPreparacionConfig["umbralJourney"];
}

export default function UmbralRitualJourney({
  journey,
}: UmbralRitualJourneyProps) {
  return (
    <section
      aria-labelledby="umbral-ritual-heading"
      className="w-full py-16 sm:py-20 px-5 sm:px-8 border-t border-[#E8E4DD]"
    >
      <div className="mx-auto max-w-5xl">
        {/* Intro header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C26D53]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            {journey.sectionKicker}
          </span>

          <h2
            id="umbral-ritual-heading"
            className="mt-3 font-display text-3xl sm:text-4xl leading-[1.15] text-[#2D2D2D] font-medium"
          >
            {journey.sectionTitle}
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#2D2D2D]/85 font-light">
            {journey.introProse}
          </p>
        </div>

        {/* Sequential 3 moments with subtle connector line */}
        <div className="mt-14 relative space-y-14 sm:space-y-16 pl-6 sm:pl-10 border-l border-[#E8E4DD]">
          {journey.moments.map((moment) => (
            <div key={moment.id} className="relative">
              {/* Timeline marker dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#FBF9F5]"
              />

              <div className="max-w-3xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C8B7A]">
                  {moment.label} · {moment.timing}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-[#2D2D2D] font-medium">
                  {moment.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#2D2D2D]/80 font-light">
                  {moment.contextSubtitle}
                </p>
              </div>

              <div
                className={
                  moment.layout === "centered"
                    ? "mt-6 max-w-2xl"
                    : "mt-6 grid grid-cols-1 md:grid-cols-2 gap-6"
                }
              >
                {moment.resources.map((res) => (
                  <ResourceCard key={res.id} resource={res} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Closing integrative quote box */}
        <blockquote className="mx-auto mt-14 max-w-3xl rounded-r-xl border border-[#E8E4DD] border-l-4 border-l-[#D4AF37] bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_3px_16px_rgba(45,45,45,0.03)]">
          <p className="font-display text-xl sm:text-2xl italic leading-relaxed text-[#2D2D2D]">
            {journey.closingQuote}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
