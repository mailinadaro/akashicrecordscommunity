import React from "react";
import Image from "next/image";
import {
  Check,
  Lock,
  Sparkles,
  Calendar,
  Users,
  MessageCircle,
  ArrowUpRight,
  Info,
} from "lucide-react";
import { almaPresenteConfig } from "@/config/pages/alma-presente.config";
import RichText from "@/components/ui/atoms/RichText";
import InvestmentKinematicWrapper from "@/components/animations/InvestmentKinematicWrapper";
import MembershipStartCountdown from "@/components/sections/membresia/MembershipStartCountdown";
import { PRICING_DATA } from "@/data/almaPresenteData";

export interface MembershipPricingSectionProps {
  readonly id?: string;
  readonly quarterlyHref?: string;
  readonly annualHref?: string;
  readonly whatsappHref?: string;
}

export default function MembershipPricingSection({
  id = "planes",
  quarterlyHref = almaPresenteConfig.checkout.quarterlyUrl,
  annualHref = almaPresenteConfig.checkout.annualUrl,
  whatsappHref = almaPresenteConfig.whatsappUrl,
}: MembershipPricingSectionProps) {
  const { quarterly, annual } = PRICING_DATA;
  const spotlight = annual.campaignSpotlight;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative w-full bg-surface-secondary text-text-primary py-20 sm:py-24 lg:py-28 overflow-x-clip border-t border-border-default"
    >
      <InvestmentKinematicWrapper>
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Encabezado editorial */}
          <div
            data-investment-header
            className="text-center max-w-3xl mx-auto mb-14 lg:mb-16"
          >
            <span className="type-label text-gold-700 mb-3 block">
              {PRICING_DATA.eyebrow}
            </span>

            <h2
              id={`${id}-heading`}
              className="type-h2 text-plum-950 mb-4"
            >
              {PRICING_DATA.heading}
            </h2>

            <div className="space-y-3 max-w-[56ch] mx-auto type-lead text-plum-600">
              {PRICING_DATA.leadParagraphs.map((paragraph) => (
                <p key={paragraph}>
                  <RichText
                    text={paragraph}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>
              ))}
            </div>

            <MembershipStartCountdown
              targetIso={almaPresenteConfig.schedule.programStartIso}
            />
          </div>

          {/* Grid asimétrico 5/7 en desktop (1 columna explícita en mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* TARJETA 1: MEMBRESÍA TRIMESTRAL (5 cols, sticky en desktop para comparar sin vacío inferior) */}
            <article
              data-investment-card="standard"
              className="lg:col-span-5 lg:sticky lg:top-24 relative flex flex-col justify-between rounded-3xl bg-surface-page border border-border-default p-6 sm:p-8 lg:p-9 transition-all duration-300 hover:shadow-lg hover:border-gold-500/40"
            >
              <div>
                {/* Header rápido del plan */}
                <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
                  <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-plum-950">
                    {quarterly.label}
                  </span>
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-sans uppercase tracking-[0.16em] font-semibold bg-surface-secondary text-plum-600 border border-border-default">
                    {quarterly.durationBadge}
                  </span>
                </div>

                <h3 className="type-h3 text-plum-950 mb-3">
                  {quarterly.title}
                </h3>

                <p className="type-body text-plum-600 mb-6 max-w-[46ch]">
                  <RichText
                    text={quarterly.description}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>

                {/* Bloque de precio escaneable + fórmula resumen */}
                <div className="pt-5 pb-6 border-t border-border-default/80">
                  <span className="font-body text-xs sm:text-sm text-plum-600/80 line-through block mb-1">
                    {quarterly.regularPriceLabel}
                  </span>

                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-sans text-2xl text-plum-600 font-light">
                      $
                    </span>
                    <span className="font-body text-5xl sm:text-[54px] text-plum-950 font-extrabold tracking-tight leading-none">
                      {quarterly.priceAmount}
                    </span>
                    <span className="font-sans text-xs text-plum-600 font-semibold uppercase tracking-wider ml-1">
                      {quarterly.priceUnit}
                    </span>
                  </div>

                  <p className="mt-4 px-3.5 py-2.5 rounded-xl bg-surface-secondary border border-border-default/80 font-body text-xs sm:text-[13px] text-plum-950 font-medium leading-snug">
                    {quarterly.quickSummary}
                  </p>

                  <p className="font-body text-[11px] sm:text-xs text-plum-600 font-light leading-relaxed mt-3">
                    {quarterly.renewalNote}
                  </p>
                </div>

                {/* Desglose de incluidos */}
                <div className="pt-5 pb-6 border-t border-border-default/80">
                  <h4 className="font-display italic text-lg sm:text-xl text-plum-950 mb-4">
                    {quarterly.includesTitle}
                  </h4>

                  <div className="space-y-5">
                    {quarterly.blocks.map((block, bIndex) => (
                      <div
                        key={block.heading}
                        data-investment-block
                        className={`space-y-2.5 ${
                          bIndex > 0 ? "pt-4 border-t border-border-default/50" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2 text-gold-700">
                          {bIndex === 0 ? (
                            <Calendar
                              className="w-3.5 h-3.5 text-gold-700 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Users
                              className="w-3.5 h-3.5 text-gold-700 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-bold text-plum-950">
                            {block.heading}
                          </span>
                        </div>

                        <ul className="space-y-2.5 pl-0.5">
                          {block.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-0.5">
                                <Check
                                  className="w-2.5 h-2.5 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="type-body text-plum-600">
                                <RichText
                                  text={item}
                                  strongClassName="font-semibold text-plum-950"
                                />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aclaración transparente */}
                <div className="mb-6 p-4 rounded-2xl bg-surface-secondary border border-border-default flex items-start gap-2.5 text-xs font-body text-plum-600 font-light leading-relaxed">
                  <Info
                    className="w-4 h-4 text-gold-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p>
                    <RichText
                      text={quarterly.transparencyNote}
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>
                </div>
              </div>

              {/* CTA Trimestral */}
              <div className="mt-auto pt-6 border-t border-border-default/80 flex flex-col gap-3 text-center">
                <a
                  href={quarterlyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 rounded-full border-2 border-plum-950 text-plum-950 hover:bg-plum-950 hover:text-white font-sans text-[11px] font-bold uppercase tracking-[0.07em] xl:tracking-[0.08em] leading-snug transition-all duration-300 text-center cursor-pointer active:scale-[0.98] xl:whitespace-nowrap"
                >
                  {quarterly.ctaLabel}
                </a>

                <p className="text-[11px] font-body text-plum-600 font-light flex items-start sm:items-center justify-center gap-1.5 leading-snug pt-0.5">
                  <Lock
                    className="w-3 h-3 text-gold-700 shrink-0 mt-0.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <span>{quarterly.securityNote}</span>
                </p>
              </div>
            </article>

            {/* TARJETA 2: MEMBRESÍA ANUAL (7 cols, destacada con bloque visual de campaña) */}
            <article
              data-investment-card="hero"
              className="lg:col-span-7 relative flex flex-col justify-between rounded-3xl bg-gradient-to-b from-surface-secondary via-surface-page to-surface-secondary border-2 border-gold-500 p-6 sm:p-8 lg:p-9 shadow-xl shadow-gold-700/10 z-20 transition-all duration-300 hover:shadow-2xl"
            >
              {/* Badge superior honesto de campaña */}
              {annual.floatingBadge && (
                <div
                  data-investment-badge
                  className="absolute -top-3.5 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-30 flex justify-center"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 max-w-full px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.1em] sm:tracking-[0.16em] font-bold bg-gold-500 text-plum-950 shadow-md text-center sm:whitespace-nowrap">
                    <Sparkles
                      className="w-3 h-3 text-plum-950 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{annual.floatingBadge}</span>
                  </span>
                </div>
              )}

              <div>
                {/* Header rápido del plan */}
                <div className="flex items-center justify-between gap-2 flex-wrap mb-4 pt-3 sm:pt-1">
                  <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-plum-950">
                    {annual.label}
                  </span>
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-sans uppercase tracking-[0.16em] font-bold bg-gold-500/15 text-gold-700 border border-gold-400/40">
                    {annual.durationBadge}
                  </span>
                </div>

                <h3 className="type-h3 text-plum-950 mb-3">
                  {annual.title}
                </h3>

                <p className="type-body text-plum-600 mb-6 max-w-[54ch]">
                  <RichText
                    text={annual.description}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>

                {/* Bloque de precio escaneable + fórmula resumen */}
                <div className="pt-5 pb-6 border-t border-gold-400/35">
                  <span className="font-body text-xs sm:text-sm text-plum-600/80 line-through block mb-1">
                    {annual.regularPriceLabel}
                  </span>

                  <div className="flex items-baseline justify-between gap-4 flex-wrap">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-sans text-2xl text-gold-700 font-light">
                        $
                      </span>
                      <span className="font-body text-5xl sm:text-[56px] text-plum-950 font-extrabold tracking-tight leading-none">
                        {annual.priceAmount}
                      </span>
                      <span className="font-sans text-xs text-gold-700 font-bold uppercase tracking-wider ml-1">
                        {annual.priceUnit}
                      </span>
                    </div>

                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-plum-950 font-sans text-xs font-semibold">
                      {annual.monthlyEquivalent}
                    </span>
                  </div>

                  <p className="mt-4 px-3.5 py-2.5 rounded-xl bg-gold-500/10 border border-gold-400/35 font-body text-xs sm:text-[13px] text-plum-950 font-medium leading-snug">
                    {annual.quickSummary}
                  </p>

                  <p className="font-body text-[11px] sm:text-xs text-plum-600 font-light leading-relaxed mt-3">
                    {annual.renewalNote}
                  </p>
                </div>

                {/* BLOQUE VISUAL PROTAGONISTA: INICIACIÓN AKÁSHICA EN VIVO (SOLO EN CAMPAÑA ACTIVA) */}
                {spotlight && (
                  <div
                    data-investment-block
                    className="mb-6 rounded-2xl bg-plum-950 text-gold-200 border border-gold-400/40 p-5 sm:p-6 shadow-lg shadow-plum-950/15"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 font-sans text-[10px] uppercase tracking-[0.18em] font-bold">
                        <Sparkles
                          className="w-3 h-3 text-gold-400"
                          aria-hidden="true"
                        />
                        <span>{spotlight.eyebrow}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-[11px] font-sans text-gold-200 font-semibold">
                        <Calendar
                          className="w-3.5 h-3.5 text-gold-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{spotlight.datesLabel}</span>
                      </span>
                    </div>

                    <h4 className="font-display italic text-xl sm:text-2xl text-white font-normal leading-[1.22] mb-2">
                      {spotlight.title}
                    </h4>

                    <p className="font-body text-xs sm:text-[13px] text-gold-200/90 font-light leading-relaxed mb-4">
                      <RichText
                        text={spotlight.description}
                        strongClassName="font-semibold text-white"
                      />
                    </p>

                    {/* Dúo fotográfico editorial: Tamara en vivo + Manual/Bitácora */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-4">
                      <figure className="sm:col-span-7 relative aspect-[16/10] rounded-xl overflow-hidden border border-gold-400/30">
                        <Image
                          src={spotlight.photos[0].src}
                          alt={spotlight.photos[0].alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 380px"
                          className="object-cover object-center"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-plum-950/10 to-transparent"
                          aria-hidden="true"
                        />
                        <figcaption className="absolute bottom-2 left-2.5 right-2.5 font-sans text-[10px] uppercase tracking-[0.14em] text-gold-200 font-semibold">
                          {spotlight.photos[0].caption}
                        </figcaption>
                      </figure>

                      <figure className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:h-full rounded-xl overflow-hidden border border-gold-400/30">
                        <Image
                          src={spotlight.photos[1].src}
                          alt={spotlight.photos[1].alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 260px"
                          className="object-cover object-center"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-plum-950/10 to-transparent"
                          aria-hidden="true"
                        />
                        <figcaption className="absolute bottom-2 left-2.5 right-2.5 font-sans text-[10px] uppercase tracking-[0.14em] text-gold-200 font-semibold">
                          {spotlight.photos[1].caption}
                        </figcaption>
                      </figure>
                    </div>

                    {/* Checklist compacto en 2 columnas */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-4">
                      {spotlight.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-gold-500 text-plum-950 flex items-center justify-center shrink-0 mt-0.5">
                            <Check
                              className="w-2.5 h-2.5 stroke-[2.75]"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="font-body text-xs text-gold-200/95 font-light leading-snug">
                            <RichText
                              text={item}
                              strongClassName="font-semibold text-white"
                            />
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Disclaimer explícito de beneficio temporal de campaña */}
                    <p className="pt-3 border-t border-gold-400/20 font-body italic text-[11px] text-gold-200/80 font-light leading-relaxed">
                      {spotlight.disclaimer}
                    </p>
                  </div>
                )}

                {/* ¿Qué más incluye tu Pase Anual? */}
                <div className="pt-5 pb-6 border-t border-gold-400/35">
                  <h4 className="font-display italic text-lg sm:text-xl text-plum-950 mb-4">
                    {annual.includesTitle}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {annual.blocks.map((block, bIndex) => (
                      <div
                        key={block.heading}
                        data-investment-block
                        className="space-y-2.5"
                      >
                        <div className="flex items-center gap-2">
                          {bIndex === 0 ? (
                            <Calendar
                              className="w-3.5 h-3.5 text-gold-700 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Users
                              className="w-3.5 h-3.5 text-gold-700 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-bold text-plum-950">
                            {block.heading}
                          </span>
                        </div>

                        <ul className="space-y-2.5 pl-0.5">
                          {block.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="w-4 h-4 rounded-full bg-gold-500 text-plum-950 flex items-center justify-center shrink-0 mt-0.5">
                                <Check
                                  className="w-2.5 h-2.5 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="type-body text-plum-600">
                                <RichText
                                  text={item}
                                  strongClassName="font-semibold text-plum-950"
                                />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nota de cierre del Plan Anual */}
                <div className="mb-6 p-4 rounded-2xl bg-gold-500/12 border border-gold-400/40 text-xs sm:text-[13px] font-body text-plum-600 font-light leading-relaxed">
                  <RichText
                    text={annual.closingNote}
                    strongClassName="font-semibold text-plum-950"
                  />
                </div>
              </div>

              {/* CTA Anual */}
              <div className="mt-auto pt-6 border-t border-gold-400/35 flex flex-col gap-3 text-center">
                <a
                  href={annualHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 rounded-full bg-gold-500 hover:bg-gold-400 text-plum-950 font-sans text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-all duration-300 text-center cursor-pointer shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.98] whitespace-normal lg:whitespace-nowrap"
                >
                  {annual.ctaLabel}
                </a>

                <p className="text-[11px] font-body text-plum-950/85 font-normal flex items-start sm:items-center justify-center gap-1.5 leading-snug pt-0.5">
                  <Lock
                    className="w-3 h-3 text-gold-700 shrink-0 mt-0.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <span>{annual.securityNote}</span>
                </p>
              </div>
            </article>
          </div>

          {/* Puente de conversación directa por WhatsApp */}
          <div
            data-investment-footer
            className="mt-12 rounded-2xl bg-surface-page border border-border-default px-5 py-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-plum-950 text-gold-200 flex items-center justify-center shrink-0 mt-0.5">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-sans text-sm sm:text-base font-semibold text-plum-950">
                  {PRICING_DATA.whatsappBridgeTitle}
                </p>
                <p className="type-body text-plum-600 mt-1 max-w-[54ch]">
                  {PRICING_DATA.whatsappBridgeText}
                </p>
                <p className="font-body text-xs text-plum-600/80 font-light mt-1">
                  {PRICING_DATA.whatsappBridgeSubnote}
                </p>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-plum-950 text-plum-950 hover:bg-plum-950 hover:text-white font-sans text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-all duration-200 whitespace-normal sm:whitespace-nowrap"
            >
              <span>{PRICING_DATA.whatsappBridgeCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </InvestmentKinematicWrapper>
    </section>
  );
}
