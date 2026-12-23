import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  Gift,
  Sparkles,
  Users,
} from "lucide-react";
import type {
  ReplayBridgePillarItem,
  ReplayMembershipBridgeConfig,
} from "@/config/pages/entre-dos-ciclos.config";
import ReplayLaunchCountdown from "./ReplayLaunchCountdown";

export interface ReplayMembershipBridgeProps {
  readonly bridge: ReplayMembershipBridgeConfig;
}

function PillarIcon({ icon }: { readonly icon: ReplayBridgePillarItem["icon"] }) {
  switch (icon) {
    case "compass":
      return (
        <Compass
          className="w-4 h-4 text-gold-300 shrink-0"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      );
    case "sparkles":
      return (
        <Sparkles
          className="w-4 h-4 text-gold-300 shrink-0"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      );
    case "users":
      return (
        <Users
          className="w-4 h-4 text-gold-300 shrink-0"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      );
  }
}

export default function ReplayMembershipBridge({
  bridge,
}: ReplayMembershipBridgeProps) {
  const { almaPresente, iniciacion } = bridge;

  return (
    <section aria-labelledby="replay-bridge-heading" className="space-y-6">
      {/* 1. Gancho de transición post-replay + Barra OTO con cuenta regresiva */}
      <div className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2
            id="replay-bridge-heading"
            className="font-display italic font-normal text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.18] pb-1 text-white"
          >
            {bridge.transitionHeading}
          </h2>
          <p className="font-body text-sm sm:text-base text-[#F7E3C6]/90 leading-relaxed">
            {bridge.transitionSubtitle}
          </p>
        </div>

        {bridge.deadlineIso && bridge.countdownLabel && bridge.countdownDeadlineTag ? (
          <ReplayLaunchCountdown
            deadlineIso={bridge.deadlineIso}
            label={bridge.countdownLabel}
            deadlineTag={bridge.countdownDeadlineTag}
          />
        ) : null}
      </div>

      {/* 2. OTO Protagonista: Membresía Alma Presente 2027 */}
      <article className="relative overflow-hidden rounded-2xl border border-gold-300/45 bg-gradient-to-b from-[#2a123d]/95 via-plum-950/95 to-[#170624]/98 p-5 sm:p-7 shadow-[0_24px_60px_rgba(8,2,15,0.65)] space-y-6">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-72 h-56 rounded-full bg-gold-500/15 blur-3xl"
          aria-hidden="true"
        />

        {/* Cabecera visual asimétrica: Promesa + Collage fotográfico real */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <Image
                src={almaPresente.logoSrc}
                alt={almaPresente.logoAlt}
                width={almaPresente.logoWidth}
                height={almaPresente.logoHeight}
                sizes="170px"
                className="h-11 sm:h-13 w-auto object-contain object-left brightness-115"
              />
              <span className="inline-flex items-center px-3 py-1 rounded-full border border-gold-300/55 bg-gold-500/20 text-[#FFF0D6] font-sans text-[10.5px] font-bold uppercase tracking-wider">
                {almaPresente.launchPill}
              </span>
            </div>

            <h3 className="font-display font-normal text-2xl sm:text-3xl leading-[1.15] text-white">
              {almaPresente.heading}
            </h3>

            <p className="font-body text-xs sm:text-sm text-white/85 leading-relaxed max-w-[52ch]">
              {almaPresente.audienceCue}
            </p>
          </div>

          {/* Collage fotográfico real de 2 planos */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-gold-400/30 bg-[#1a0824]">
              <Image
                src={almaPresente.primaryPhotoSrc}
                alt={almaPresente.primaryPhotoAlt}
                fill
                sizes="(max-width: 1024px) 45vw, 200px"
                className="object-cover object-center"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-gold-400/30 bg-[#1a0824]">
              <Image
                src={almaPresente.secondaryPhotoSrc}
                alt={almaPresente.secondaryPhotoAlt}
                fill
                sizes="(max-width: 1024px) 45vw, 200px"
                className="object-cover object-[50%_22%]"
              />
            </div>
          </div>
        </div>

        {/* 3 Micro-tarjetas escaneables: Qué vives cada mes */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {almaPresente.pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-xl border border-gold-400/25 bg-white/[0.04] p-4 flex flex-col gap-2 text-left"
            >
              <div className="inline-flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <h4 className="font-body text-xs sm:text-sm font-bold text-[#FFF0D6] leading-tight">
                  {pillar.title}
                </h4>
              </div>
              <p className="font-body text-xs text-white/80 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Caja Dorada del Bono Exclusivo: Iniciación 100% Bonificada (sin mencionar precios) */}
        <div className="relative z-10 rounded-2xl border border-gold-300/60 bg-gradient-to-r from-gold-500/18 via-gold-400/12 to-plum-950/90 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center text-left">
          <div className="sm:col-span-3 relative aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden border border-gold-300/45 bg-[#1a0824]">
            <Image
              src={almaPresente.bonusBox.photoSrc}
              alt={almaPresente.bonusBox.photoAlt}
              fill
              sizes="(max-width: 640px) 100vw, 180px"
              className="object-cover object-top"
            />
          </div>

          <div className="sm:col-span-9 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gold-400 text-plum-950 font-sans text-[10.5px] font-extrabold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>{almaPresente.bonusBox.badge}</span>
            </span>

            <h4 className="font-display italic font-normal text-xl sm:text-2xl leading-[1.2] pb-0.5 text-white">
              {almaPresente.bonusBox.title}
            </h4>

            <p className="font-body text-xs sm:text-sm text-[#FFF4E2]/90 leading-relaxed">
              {almaPresente.bonusBox.description}
            </p>
          </div>
        </div>

        {/* CTA principal de curiosidad hacia /alma-presente */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <Link
            href={almaPresente.ctaHref}
            className="group inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-6 sm:px-7 font-body text-xs sm:text-sm font-bold uppercase tracking-wider text-plum-950 shadow-lg shadow-gold-500/30 transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap"
          >
            <span>{almaPresente.ctaLabel}</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </Link>

          <p className="font-body text-xs text-[#F5D7AD]/90 leading-snug text-left sm:text-right max-w-[34ch]">
            {almaPresente.ctaMicroNote}
          </p>
        </div>
      </article>

      {/* 3. Segundo Camino Visual: Iniciación Akáshica en Vivo (3 semanas) */}
      <article className="overflow-hidden rounded-2xl border border-gold-400/30 bg-white/[0.04] backdrop-blur-md shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-4 min-h-[210px] lg:min-h-full bg-[#1a0824] overflow-hidden">
            <Image
              src={iniciacion.photoSrc}
              alt={iniciacion.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              className="object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-plum-950/55"
              aria-hidden="true"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold-300/55 bg-plum-950/85 text-[#FFF0D6] font-body text-xs font-semibold backdrop-blur-sm">
              <Calendar
                className="w-3.5 h-3.5 text-gold-300 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>{iniciacion.startDatePill}</span>
            </span>
          </div>

          <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4 text-left">
            <div className="space-y-2.5">
              <p className="font-body text-xs font-semibold text-gold-200">
                {iniciacion.forkLabel}
              </p>

              <h3 className="font-display italic font-normal text-2xl sm:text-3xl leading-[1.18] pb-0.5 text-white">
                {iniciacion.title}
              </h3>

              <p className="font-body text-xs sm:text-sm text-white/90 leading-relaxed max-w-[58ch]">
                {iniciacion.promise}
              </p>

              <p className="font-body text-xs text-[#F5D7AD]/90 leading-relaxed max-w-[58ch]">
                {iniciacion.audienceCue}
              </p>
            </div>

            {/* Roadmap visual de 3 semanas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {iniciacion.weeks.map((week) => (
                <div
                  key={week.id}
                  className="rounded-xl border border-gold-400/25 bg-plum-950/75 px-3 py-2.5"
                >
                  <span className="block font-sans text-[10px] font-bold uppercase tracking-wider text-gold-300">
                    {week.dateLabel}
                  </span>
                  <span className="mt-1 block font-body text-xs font-medium text-white leading-snug">
                    {week.outcome}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
              <p className="font-body text-xs text-white/75 leading-snug max-w-[38ch]">
                {iniciacion.accessNote}
              </p>

              <Link
                href={iniciacion.ctaHref}
                className="group inline-flex items-center justify-center gap-2 h-11 shrink-0 rounded-xl border border-gold-300/65 bg-plum-950/85 hover:bg-gold-500/15 hover:border-gold-200 px-5 font-body text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFF0D6] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                <span>{iniciacion.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 text-gold-300 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
