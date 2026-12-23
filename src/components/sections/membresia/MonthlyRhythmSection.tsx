import React from "react";
import Image from "next/image";
import {
  Compass,
  BookOpen,
  Sunrise,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import MonthlyOrbitScrollWrapper from "@/components/animations/MonthlyOrbitScrollWrapper";
import RichText from "@/components/ui/atoms/RichText";
import {
  MONTHLY_RHYTHM,
  type MonthlyMomentItem,
} from "@/data/almaPresenteData";

function MomentIcon({
  name,
  className = "w-5 h-5 stroke-[1.75]",
}: {
  readonly name: MonthlyMomentItem["iconName"];
  readonly className?: string;
}) {
  switch (name) {
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "book":
      return <BookOpen className={className} aria-hidden="true" />;
    case "sunrise":
      return <Sunrise className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
  }
}

const NODE_POSITIONS: readonly {
  readonly containerStyle: React.CSSProperties;
  readonly labelClass: string;
}[] = [
  {
    containerStyle: { left: "50%", top: "10.5%" },
    labelClass: "bottom-full mb-2.5 left-1/2 -translate-x-1/2 text-center",
  },
  {
    containerStyle: { left: "89.5%", top: "50%" },
    labelClass: "top-full mt-2.5 left-1/2 -translate-x-1/2 text-center",
  },
  {
    containerStyle: { left: "50%", top: "89.5%" },
    labelClass: "top-full mt-2.5 left-1/2 -translate-x-1/2 text-center",
  },
  {
    containerStyle: { left: "10.5%", top: "50%" },
    labelClass: "top-full mt-2.5 left-1/2 -translate-x-1/2 text-center",
  },
];

const ORBIT_CIRCUMFERENCE = 2 * Math.PI * 142;
const ORBIT_QUARTER_ARC = ORBIT_CIRCUMFERENCE / 4;

export default function MonthlyRhythmSection() {
  const {
    heading,
    subtitle,
    arcSteps,
    videoSrc,
    posterSrc,
    moments,
    libraryExtras,
    closingLine,
  } = MONTHLY_RHYTHM;

  return (
    <section
      id="ritmo-mensual"
      aria-labelledby="monthly-rhythm-heading"
      className="relative w-full bg-plum-950 text-[#F5EFE6] overflow-x-clip"
    >
      {/* Lienzo de fondo sticky: mantiene el video de galaxia nítido y sin estirarse durante todo el scroll */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <Image
            src={posterSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom opacity-75"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={posterSrc}
            className="motion-reduce:hidden absolute inset-0 w-full h-full object-cover object-bottom opacity-80"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>

          {/* Velos atmosféricos ciruela */}
          <div className="absolute inset-0 bg-plum-950/42" />
          <div className="absolute inset-0 bg-gradient-to-b from-plum-950/90 via-plum-950/28 to-plum-950/92" />
        </div>
      </div>

      <MonthlyOrbitScrollWrapper className="relative z-10">
        {/* Aire generoso arriba y abajo de los copies iniciales y finales */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-36 lg:pb-36">
          {/* 1. Encabezado editorial centrado con arco narrativo del mes */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 lg:mb-24">
            <h2
              id="monthly-rhythm-heading"
              className="type-h2 text-white mb-4"
            >
              {heading}
            </h2>
            <p className="type-lead text-[#F5EFE6] max-w-[56ch] mx-auto">
              <RichText
                text={subtitle}
                strongClassName="font-semibold text-white"
              />
            </p>

            {/* Recorrido del proceso en 4 verbos */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-full bg-plum-950/80 border border-white/25 backdrop-blur-xs">
              {arcSteps.map((step, index) => (
                <React.Fragment key={step}>
                  <span className="type-label text-white tracking-[0.14em]">
                    {step}
                  </span>
                  {index < arcSteps.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-white/70 shrink-0" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* 2. Escenario de 2 columnas: Rueda orbital STICKY a la izquierda + 4 tarjetas sólidas por scroll a la derecha */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* COLUMNA IZQUIERDA STICKY (solo desktop >= 1024px) */}
            <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-28 flex-col items-center justify-center py-6">
              <div
                aria-hidden="true"
                className="relative w-[300px] h-[300px] xl:w-[336px] xl:h-[336px] select-none"
              >
                {/* Anillo exterior punteado */}
                <div className="absolute inset-0 rounded-full border border-dashed border-gold-300/25 animate-[spin_75s_linear_infinite] motion-reduce:animate-none" />

                {/* SVG Orbital controlado por ScrollTrigger */}
                <svg
                  viewBox="0 0 360 360"
                  className="absolute inset-0 w-full h-full overflow-visible"
                >
                  <circle
                    cx="180"
                    cy="180"
                    r="142"
                    fill="none"
                    stroke="rgba(232, 198, 134, 0.28)"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="96"
                    fill="none"
                    stroke="rgba(232, 198, 134, 0.14)"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />

                  {/* Grupo rotatorio sincronizado al scroll */}
                  <g data-orbit-arc>
                    <circle
                      cx="180"
                      cy="180"
                      r="142"
                      fill="none"
                      stroke="rgba(218, 168, 92, 0.95)"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeDasharray={`${ORBIT_QUARTER_ARC} ${ORBIT_CIRCUMFERENCE - ORBIT_QUARTER_ARC}`}
                      transform="rotate(-45 180 180)"
                    />
                    <circle
                      cx="322"
                      cy="180"
                      r="5.5"
                      fill="#FCE3B4"
                      opacity="0.98"
                    />
                  </g>
                </svg>

                {/* Medallón central */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 xl:w-36 xl:h-36 rounded-full bg-plum-950/85 backdrop-blur-md border border-gold-400/35 flex flex-col items-center justify-center text-center px-3 shadow-[0_0_50px_rgba(24,7,38,0.75)]">
                    <div className="relative w-9 h-9 rounded-full bg-gold-500/18 border border-gold-400/40 flex items-center justify-center text-gold-300 mb-2">
                      {moments.map((moment, idx) => (
                        <span
                          key={moment.numeral}
                          data-orbit-center-icon
                          className={`absolute inset-0 flex items-center justify-center ${
                            idx === 0 ? "opacity-100" : "opacity-0 invisible"
                          }`}
                        >
                          <MomentIcon
                            name={moment.iconName}
                            className="w-4 h-4 stroke-[1.75]"
                          />
                        </span>
                      ))}
                    </div>

                    <span
                      data-orbit-center-num
                      className="font-mono text-xs tracking-[0.2em] text-white font-semibold"
                    >
                      01 / 04
                    </span>

                    <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.14em] text-[#F5EFE6] whitespace-nowrap">
                      Ciclo mensual
                    </span>
                  </div>
                </div>

                {/* 4 Nodos cardinales (indicadores pasivos impulsados por el scroll) */}
                {moments.map((moment, idx) => {
                  const pos = NODE_POSITIONS[idx];

                  return (
                    <div
                      key={moment.numeral}
                      style={pos.containerStyle}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <div
                        data-orbit-node
                        data-active={idx === 0 ? "true" : "false"}
                        className="group relative flex items-center justify-center w-12 h-12 rounded-full font-sans text-xs font-bold tracking-wider transition-all duration-500 bg-plum-950/90 text-[#F5EFE6] border border-white/30 data-[active=true]:bg-surface-action-gold data-[active=true]:text-text-on-gold data-[active=true]:border-white/50 data-[active=true]:scale-110 data-[active=true]:shadow-[0_0_28px_rgba(148,101,51,0.7)] data-[active=true]:ring-4 data-[active=true]:ring-white/20"
                      >
                        <span>{moment.numeral}</span>
                        <span
                          className={`absolute whitespace-nowrap font-sans text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 text-[#F5EFE6]/85 font-medium group-data-[active=true]:text-white group-data-[active=true]:font-bold ${pos.labelClass}`}
                        >
                          {moment.shortLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* COLUMNA DERECHA: 4 tarjetas sólidas de lectura clara que avanzan con el scroll */}
            <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-8 lg:gap-24 lg:py-8">
              {moments.map((moment, idx) => (
                <article
                  key={moment.numeral}
                  data-orbit-card
                  data-active={idx === 0 ? "true" : "false"}
                  className="rounded-3xl bg-surface-secondary text-plum-950 border border-gold-700/35 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-18px_rgba(16,5,28,0.65)] transition-all duration-500 lg:opacity-40 lg:scale-[0.985] lg:data-[active=true]:opacity-100 lg:data-[active=true]:scale-100 lg:data-[active=true]:border-gold-700"
                >
                  <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-5 border border-gold-700/20 bg-surface-tertiary">
                    <Image
                      src={moment.imageSrc}
                      alt={moment.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 560px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-full bg-plum-950 text-white flex items-center justify-center shrink-0">
                        <MomentIcon
                          name={moment.iconName}
                          className="w-4 h-4 stroke-[1.75]"
                        />
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-700/12 border border-gold-700/30 text-plum-950 font-sans text-[11px] uppercase tracking-[0.16em] font-bold">
                        <span>{moment.numeral}</span>
                        <span aria-hidden="true">·</span>
                        <span>{moment.phaseTag}</span>
                      </span>
                    </div>

                    <span className="font-sans text-[11px] uppercase tracking-[0.13em] text-gold-700 font-semibold">
                      {moment.cadence}
                    </span>
                  </div>

                  <h3 className="type-h3-stage text-plum-950 mb-2">
                    {moment.title}
                  </h3>

                  <p className="font-body text-sm sm:text-[15px] font-medium text-plum-950/90 leading-snug mb-3 max-w-[48ch]">
                    {moment.tagline}
                  </p>

                  <p className="type-body text-plum-600 max-w-[50ch]">
                    <RichText
                      text={moment.description}
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 2b. Beneficios extra de la biblioteca viva (Masterclasses + Descuentos con terapeutas) */}
          <div className="mt-14 sm:mt-16 lg:mt-20 rounded-3xl bg-plum-950/85 backdrop-blur-md border border-white/20 p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-center gap-2 text-center mb-6">
              <Sparkles className="w-4 h-4 text-[#F5EFE6] shrink-0" aria-hidden="true" />
              <h3 className="font-display italic text-xl sm:text-2xl text-white font-normal">
                {libraryExtras.heading}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {libraryExtras.items.map((extra) => (
                <article
                  key={extra.title}
                  className="rounded-2xl bg-surface-secondary text-plum-950 border border-gold-700/30 p-5 sm:p-6"
                >
                  <h4 className="font-display text-xl sm:text-[1.4rem] text-plum-950 font-normal leading-snug mb-2">
                    {extra.title}
                  </h4>
                  <p className="type-body text-plum-600 max-w-[48ch]">
                    {extra.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 3. Frase editorial de cierre centrada */}
          <div className="mt-16 sm:mt-20 lg:mt-24 text-center flex flex-col items-center">
            <div aria-hidden="true" className="w-12 h-[1.5px] bg-white/60 mb-4" />
            <p className="font-display italic text-xl sm:text-2xl text-white font-normal leading-snug max-w-[48ch]">
              <RichText
                text={closingLine}
                strongClassName="font-semibold text-white"
              />
            </p>
          </div>
        </div>
      </MonthlyOrbitScrollWrapper>
    </section>
  );
}
