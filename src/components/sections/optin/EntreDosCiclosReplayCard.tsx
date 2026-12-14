import React from "react";
import Image from "next/image";
import { CalendarClock } from "lucide-react";
import BrevoOptinForm from "@/components/forms/BrevoOptinForm";
import { entreDosCiclosConfig } from "@/config/pages/entre-dos-ciclos.config";

export default function EntreDosCiclosReplayCard() {
  const { videoSrc, posterSrc } = entreDosCiclosConfig.heroMedia;
  const { replay } = entreDosCiclosConfig;

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col justify-center my-auto">
      {/* Desktop: Tarjeta Frosted Glass unificada. Mobile: bloques verticales con formulario primero */}
      <div className="relative flex flex-col gap-4 lg:block lg:overflow-hidden lg:rounded-3xl lg:border lg:border-gold-400/30 lg:bg-plum-950/75 lg:p-5 xl:p-6 lg:shadow-2xl lg:shadow-plum-950/95 lg:backdrop-blur-2xl">
        <div
          className="hidden lg:block pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[32rem] h-40 bg-gold-500/15 rounded-full blur-3xl"
          aria-hidden="true"
        />

        {/* 1. Encabezado */}
        <header className="relative overflow-hidden rounded-2xl border border-gold-300/40 shadow-xl shadow-black/50 min-h-[340px] sm:min-h-[380px] flex flex-col items-center justify-start text-center gap-2.5 px-4 pt-5 pb-28 sm:px-6 sm:pt-7 sm:pb-32 lg:min-h-0 lg:justify-center lg:overflow-visible lg:rounded-none lg:border-0 lg:border-b lg:border-gold-400/20 lg:shadow-none lg:px-0 lg:py-0 lg:pb-3.5 lg:mb-4 lg:gap-1.5">
          {/* Video visual exclusivo de la cabecera Mobile / Tablet */}
          <div className="lg:hidden absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={posterSrc}
              className="w-full h-full object-cover object-bottom"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,4,26,0.92)_0%,rgba(22,6,34,0.84)_50%,rgba(24,7,36,0.34)_72%,transparent_90%)]" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center gap-2 lg:gap-1.5">
            {/* Badge + Vigencia */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-gold-300/70 lg:border-gold-400/45 bg-[#160522]/90 lg:bg-gold-500/20 text-[#FFF0D6] lg:text-gold-200 font-sans text-[10.5px] sm:text-xs font-semibold tracking-wider uppercase shadow-md backdrop-blur-sm">
                <span>{replay.badge}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#160522]/85 border border-gold-300/35 lg:bg-transparent lg:px-0 lg:py-0 lg:border-0 text-xs sm:text-sm font-body text-[#FFE4BE] lg:text-gold-300 font-semibold lg:font-medium shadow-sm lg:shadow-none">
                <CalendarClock
                  className="w-3.5 h-3.5 text-gold-300 shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span>{replay.availabilityLabel}</span>
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-normal tracking-tight text-white leading-none drop-shadow-[0_2px_12px_rgba(10,2,18,0.98)] lg:drop-shadow-none">
              {replay.title}
            </h1>

            <h2 className="font-display text-lg sm:text-xl lg:text-xl xl:text-2xl text-[#FFEBD0] lg:text-gold-200 font-medium lg:font-light italic leading-[1.2] pb-1 max-w-3xl drop-shadow-[0_2px_10px_rgba(10,2,18,0.98)] lg:drop-shadow-none">
              {replay.subtitle}
            </h2>
          </div>
        </header>

        {/* 2. Cuerpo en 2 Columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-7 items-center">
          {/* Columna Formulario Brevo: primera en mobile, derecha en desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full">
            <div className="rounded-2xl border border-gold-400/30 bg-plum-950/85 lg:bg-plum-950/60 p-4 sm:p-5 shadow-xl backdrop-blur-md">
              <BrevoOptinForm
                funnel="replay"
                redirectTo={replay.form.redirectTo}
                origenRegistro={replay.form.origenRegistro}
                evento={replay.form.evento}
                whatsappHelperText={replay.form.whatsappHelperText}
                submitLabel={replay.form.submitLabel}
                submittingLabel={replay.form.submittingLabel}
                footnote={replay.form.footnote}
              />
            </div>
          </div>

          {/* Columna Info: retrato de Tamara + promesa + qué incluye */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center text-left gap-3 sm:gap-3.5 rounded-2xl border border-gold-400/20 bg-plum-950/70 p-4 sm:p-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
            <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4">
              <div
                data-testid="tamara-cutout-photo"
                className="relative w-32 h-40 sm:w-36 sm:h-44 shrink-0 flex items-end justify-center"
              >
                <div
                  className="pointer-events-none absolute inset-2 rounded-full bg-gold-400/20 blur-xl"
                  aria-hidden="true"
                />
                <Image
                  src="/tamara/tamara_cutout_adapted.png"
                  alt="Tamara Ciriza de Akashic Records Community"
                  width={581}
                  height={709}
                  sizes="(max-width: 640px) 128px, 144px"
                  className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  priority
                />
              </div>

              <p className="font-body text-xs sm:text-sm text-white/95 leading-relaxed text-center sm:text-left">
                {replay.introLead}
              </p>
            </div>

            <div className="rounded-xl border border-gold-400/25 bg-white/[0.05] p-3.5 sm:p-4 backdrop-blur-md">
              <p className="text-xs sm:text-sm font-bold lg:font-semibold uppercase tracking-wider text-[#F5D7AD] lg:text-gold-300 mb-2">
                {replay.highlightsHeading}
              </p>
              <ul className="space-y-1.5 sm:space-y-2 font-body text-xs sm:text-sm text-white/95 leading-relaxed">
                {replay.highlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span
                      className="text-gold-200 lg:text-gold-400 text-sm shrink-0 select-none mt-0.5"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                    <span>
                      <strong className="text-white font-semibold">
                        {item.title}
                      </strong>{" "}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
