import Image from "next/image";
import { Headphones } from "lucide-react";
import type {
  LecturasPreparacionConfig,
  ResourceCardLabels,
} from "@/config/pages/lecturas-preparacion.config";
import ResourceCard from "./ResourceCard";

export interface UmbralRitualJourneyProps {
  readonly journey: LecturasPreparacionConfig["umbralJourney"];
  readonly resourceLabels?: ResourceCardLabels;
}

const ROMAN_NUMERALS: readonly string[] = ["I", "II", "III"];

export default function UmbralRitualJourney({
  journey,
  resourceLabels,
}: UmbralRitualJourneyProps) {
  return (
    <section
      aria-labelledby="umbral-ritual-heading"
      className="relative w-full min-h-[100dvh] bg-[#221208] text-[#FAF6EE] overflow-x-clip"
    >
      {/* Sticky ambient Flow video background (candlelight bokeh & golden dust motes) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <Image
            src="/preparacion/umbral-cosmos-poster.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/preparacion/umbral-cosmos-poster.jpg"
            className="motion-reduce:hidden absolute inset-0 w-full h-full object-cover object-center opacity-75"
          >
            <source src="/preparacion/umbral-cosmos-vela.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-[#1E1008]/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E1008]/85 via-transparent to-[#1E1008]/90" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl py-20 sm:py-24 px-5 sm:px-8">
        {/* Intro header */}
        <div data-prep-reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#E5BC74]">
            {journey.sectionKicker}
          </p>

          <h2
            id="umbral-ritual-heading"
            className="mt-4 font-display text-3xl sm:text-5xl leading-[1.1] text-[#FAF6EE] font-semibold"
          >
            {journey.sectionTitle}
          </h2>

          <div
            className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#CDA150] to-transparent"
            aria-hidden="true"
          />

          <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#E7DAC5]">
            {journey.introProse}
          </p>

          {journey.audioTip ? (
            <div className="mt-7 mx-auto max-w-2xl rounded-sm border border-[#CDA150]/45 bg-[#351F12]/85 backdrop-blur-sm px-5 py-4 text-left flex items-start gap-3.5">
              <Headphones
                className="w-5 h-5 text-[#E5BC74] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm leading-relaxed text-[#E7DAC5]">
                <p className="font-semibold text-[#F2CB7E]">
                  {journey.audioTip.title}
                </p>
                <p className="mt-1">{journey.audioTip.description}</p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Sequential 3 moments with Roman numerals and fine gold line */}
        <div className="mt-16 relative space-y-16 sm:space-y-20 pl-7 sm:pl-12 border-l border-[#CDA150]/35">
          {journey.moments.map((moment, idx) => (
            <div key={moment.id} data-prep-reveal className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[41px] sm:-left-[63px] top-0 flex h-7 w-7 items-center justify-center bg-[#221208] border border-[#CDA150]/60 font-display text-sm italic text-[#F2CB7E]"
              >
                {ROMAN_NUMERALS[idx] ?? moment.momentNumber}
              </span>

              <div className="max-w-3xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5BC74]">
                  {moment.label} · {moment.timing}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl text-[#FAF6EE] font-semibold">
                  {moment.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#DFD2BD]">
                  {moment.contextSubtitle}
                </p>
              </div>

              <div
                className={
                  moment.layout === "centered"
                    ? "mt-7 max-w-xl"
                    : "mt-7 grid grid-cols-1 md:grid-cols-2 gap-7"
                }
              >
                {moment.resources.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    labels={resourceLabels}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Closing integrative quote */}
        <blockquote
          data-prep-reveal
          className="mx-auto mt-16 sm:mt-20 max-w-3xl border-l-2 border-[#E5BC74] pl-6 sm:pl-8 py-2"
        >
          <p className="font-display text-2xl sm:text-3xl italic leading-relaxed text-[#FAF6EE]">
            {journey.closingQuote}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
