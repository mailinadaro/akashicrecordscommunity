import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";

export interface InitiationBridgeWeek {
  readonly id: string;
  readonly dateLabel: string;
  readonly outcome: string;
}

export interface InitiationBridgeConfig {
  readonly eyebrow: string;
  readonly startDatePill: string;
  readonly heading: string;
  readonly description: string;
  readonly bonusNote: string;
  readonly photoSrc: string;
  readonly photoAlt: string;
  readonly weeks: readonly InitiationBridgeWeek[];
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export interface InitiationBridgeCardProps {
  readonly config: InitiationBridgeConfig;
}

/**
 * Reusable RSC editorial bridge inviting lead-magnet subscribers to explore
 * the live Akashic Initiation alongside the Alma Presente membership.
 */
export default function InitiationBridgeCard({
  config,
}: InitiationBridgeCardProps) {
  return (
    <aside
      aria-labelledby="initiation-bridge-heading"
      className="cal-reveal mt-12 sm:mt-14 rounded-2xl border border-gold-400/35 bg-surface-page overflow-hidden shadow-[0_14px_36px_rgba(51,30,69,0.06)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Fotografía editorial */}
        <div className="relative lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-surface-tertiary overflow-hidden">
          <Image
            src={config.photoSrc}
            alt={config.photoAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/55 via-plum-950/10 to-transparent"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/45 bg-plum-950/85 backdrop-blur-sm px-3.5 py-1.5 font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-gold-200">
              <Calendar
                className="w-3.5 h-3.5 text-gold-400 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>{config.startDatePill}</span>
            </span>
          </div>
        </div>

        {/* Contenido y CTA */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-center text-left">
          <p className="inline-flex items-center gap-2 type-label text-gold-700 mb-2.5">
            <Sparkles
              className="w-3.5 h-3.5 text-gold-700 shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{config.eyebrow}</span>
          </p>

          <h3
            id="initiation-bridge-heading"
            className="font-display italic font-normal text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.16] tracking-[-0.015em] text-plum-950 pb-1 mb-3"
          >
            {config.heading}
          </h3>

          <p className="font-body text-sm sm:text-[15px] font-light text-plum-600 leading-relaxed max-w-[56ch] mb-5">
            {config.description}
          </p>

          {/* 3 jornadas en vivo */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
            {config.weeks.map((week) => (
              <li
                key={week.id}
                className="rounded-xl border border-border-default bg-surface-secondary/80 px-3.5 py-2.5"
              >
                <p className="font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-700">
                  {week.dateLabel}
                </p>
                <p className="mt-0.5 font-body text-xs text-plum-950 leading-snug">
                  {week.outcome}
                </p>
              </li>
            ))}
          </ul>

          <p className="font-body text-xs text-plum-600 leading-relaxed mb-6">
            {config.bonusNote}
          </p>

          <div className="flex items-center justify-start">
            <Link
              href={config.ctaHref}
              className="group inline-flex items-center justify-center gap-2.5 h-11 sm:h-12 rounded-xl border border-plum-950/25 bg-surface-tertiary/75 hover:bg-plum-950 hover:text-white px-6 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.11em] text-plum-950 transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
            >
              <span>{config.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
