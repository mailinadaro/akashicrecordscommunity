import React from "react";
import { Check, Lock, Sparkles, Clock, Calendar, Users, BookOpen } from "lucide-react";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";
import PaymentMethodBadges from "@/components/ui/PaymentMethodBadges";
import InvestmentKinematicWrapper from "@/components/animations/InvestmentKinematicWrapper";
import MobilePricingPlanSwitcher from "@/components/sections/membresia/MobilePricingPlanSwitcher";

export interface InvestmentSectionProps {
  id?: string;
  className?: string;
  ctaHrefCard1?: string;
  ctaHrefCard2?: string;
}

export default function InvestmentSection({
  id = "inscripcion",
  className = "",
  ctaHrefCard1 = iniciacionConfig.checkout.standaloneUrl,
  ctaHrefCard2 = iniciacionConfig.checkout.annualPassUrl,
}: InvestmentSectionProps) {
  const standaloneCard = (
    <article
      data-investment-card="standard"
      className="relative flex-1 flex flex-col justify-between rounded-3xl bg-surface-page border border-border-default p-6 sm:p-8 lg:p-9 transition-all duration-300 hover:shadow-lg hover:border-gold-500/40"
    >
              <div>
                <div className="mb-4">
                  <span className="inline-block px-3.5 py-1 rounded-full type-label text-plum-600 bg-surface-secondary border border-border-default">
                    Proceso de 3 semanas
                  </span>
                </div>

                <h3 className="type-h3 not-italic text-plum-950">
                  Iniciación <span className="italic font-semibold">en Vivo</span>
                </h3>
                <p className="type-label text-gold-700 tracking-[0.14em] mt-1 mb-3">
                  El Camino de Regreso a tu Alma
                </p>
                <p className="type-body text-plum-600 max-w-[48ch] mb-6">
                  Proceso guiado para <strong className="font-semibold text-plum-950">abrir, leer y cerrar tus propios Registros Akáshicos</strong> con método, discernimiento y autonomía.
                </p>

                {/* Bloque de Precio */}
                <div className="pt-4 pb-6 border-t border-border-default/70">
                  <span className="font-body text-xs sm:text-sm text-plum-600/80 line-through block mb-1">
                    Precio regular: $180 USD
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-sans text-2xl text-plum-600 font-light">$</span>
                    <span className="font-body text-5xl sm:text-[54px] text-plum-950 font-extrabold tracking-tight leading-none">
                      150
                    </span>
                    <span className="font-sans text-xs text-plum-600 font-semibold uppercase tracking-wider ml-1">
                      USD
                    </span>
                  </div>
                  <p className="font-body text-xs text-plum-600 font-light mt-2 leading-snug">
                    (o en cuotas fijas con tarjeta de crédito)
                  </p>
                </div>

                {/* 3 BLOQUES TEMÁTICOS (Card 1) */}
                <div className="space-y-5 pt-4 pb-6 border-t border-border-default/70">
                  <div data-investment-block className="space-y-2.5">
                    <div className="flex items-center gap-2 text-gold-700">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="type-label text-plum-950 tracking-[0.14em]">
                        1. Formación Sincrónica
                      </span>
                    </div>
                    <ul className="space-y-2.5 pl-0.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">3 encuentros en vivo por Zoom</strong> con Tamara Ciriza (10 h 30 min totales; 3 h 30 min cada sábado).
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">Grabaciones en Circle durante 3 meses</strong> con acceso directo desde tu inscripción.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div data-investment-block className="space-y-2.5 pt-3 border-t border-border-default/50">
                    <div className="flex items-center gap-2 text-gold-700">
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="type-label text-plum-950 tracking-[0.14em]">
                        2. Protocolos y Práctica
                      </span>
                    </div>
                    <ul className="space-y-2.5 pl-0.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">Manual «El ABC Akáshico»</strong> (PDF con protocolos y oraciones sagradas).
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">Bitácora de integración de 21 días</strong> para sostener tu práctica.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">3 meditaciones guiadas en audio</strong> (sintonización, guías y sellado).
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">Mapa de Práctica Espiritual</strong> para consolidar tu rutina.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div data-investment-block className="space-y-2.5 pt-3 border-t border-border-default/50">
                    <div className="flex items-center gap-2 text-gold-700">
                      <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="type-label text-plum-950 tracking-[0.14em]">
                        3. Comunidad del Proceso
                      </span>
                    </div>
                    <ul className="space-y-2.5 pl-0.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">Masterclass Era de Acuario</strong> incluida.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          Acceso directo al <strong className="font-semibold text-plum-950">espacio comunitario en Circle</strong> durante 3 meses.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Callout Box Continuidad consultiva */}
                <div className="mb-6 p-4 rounded-2xl bg-gold-500/10 border border-gold-400/30 type-body text-plum-950">
                  <strong className="font-semibold text-gold-700 block mb-1">
                    ¿Quieres continuar luego en comunidad?
                  </strong>
                  Si después de vivir tu Iniciación decides sumarte al Plan Anual de Alma Presente, cuentas con una <strong className="font-semibold">atención preferencial exclusiva para alumnos</strong>. Escríbenos al finalizar para conocer tu beneficio vigente.
                </div>
              </div>

      {/* CTA y Medios de Pago */}
      <div
        data-investment-footer
        className="mt-auto pt-6 border-t border-border-default/70 flex flex-col gap-3 text-center"
      >
        <a
          href={ctaHrefCard1}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 px-5 rounded-full border-2 border-plum-950 text-plum-950 hover:bg-plum-950 hover:text-white font-sans text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 text-center cursor-pointer shadow-xs whitespace-normal"
        >
          QUIERO INSCRIBIRME SOLO A LA INICIACIÓN
        </a>

        <div className="flex flex-col items-center gap-1.5 pt-1">
          <span className="text-xs font-body text-plum-600 font-light flex items-start sm:items-center justify-center gap-1.5 leading-snug">
            <Lock className="w-3.5 h-3.5 text-gold-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>Pago seguro a través de Circle · Acceso directo a la plataforma</span>
          </span>
          <PaymentMethodBadges variant="compact" align="center" />
        </div>
      </div>
    </article>
  );

  const annualPassCard = (
    <article
      data-investment-card="hero"
      className="relative flex-1 flex flex-col justify-between rounded-3xl bg-gradient-to-b from-surface-secondary via-surface-page to-surface-secondary border-2 border-gold-500 p-6 sm:p-8 lg:p-9 shadow-xl shadow-gold-700/12 z-20 transition-all duration-300 hover:shadow-2xl"
    >
      {/* Badge superior */}
      <div
        data-investment-badge
        className="mb-4 flex justify-center lg:mb-0 lg:absolute lg:-top-3.5 lg:inset-x-6 z-30"
      >
        <span className="inline-flex items-center justify-center gap-1.5 max-w-full px-4 py-1.5 rounded-full type-label text-text-on-gold bg-surface-action-gold shadow-md text-center lg:whitespace-nowrap">
          <Sparkles className="w-3 h-3 text-plum-950 shrink-0" aria-hidden="true" />
          <span>Mejor inversión</span>
        </span>
      </div>

      <div>
        <div className="mb-4 lg:pt-2">
                  <span className="inline-block px-3.5 py-1 rounded-full type-label text-gold-700 tracking-[0.14em] bg-gold-500/15 border border-gold-400/35">
                    Iniciación en vivo + Membresía anual 2027
                  </span>
                </div>

                <h3 className="type-h3 not-italic text-plum-950">
                  Pase Anual <span className="italic font-semibold">Alma Presente</span>
                </h3>
                <p className="type-label text-gold-700 tracking-[0.14em] mt-1 mb-3">
                  Todo tu 2027 acompañada + Iniciación 100% bonificada
                </p>
                <p className="type-body text-plum-600 max-w-[50ch] mb-6">
                  Tu iniciación intensiva en vivo <strong className="font-semibold text-plum-950">100% bonificada</strong> y todo tu año de acompañamiento terapéutico, astrológico y comunitario resuelto.
                </p>

                {/* Bloque de Precio */}
                <div className="pt-4 pb-6 border-t border-gold-400/35">
                  <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                    <span className="font-body text-xs sm:text-sm text-plum-600/80 line-through">
                      Valor real: más de $540 USD
                    </span>
                    <span className="inline-block px-2.5 py-0.5 rounded-full type-label text-plum-950 tracking-[0.12em] bg-gold-500/20 border border-gold-400/50">
                      Ahorras más de $220 USD
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-sans text-2xl text-gold-700 font-light">$</span>
                    <span className="font-body text-5xl sm:text-[54px] text-plum-950 font-extrabold tracking-tight leading-none">
                      324
                    </span>
                    <span className="font-sans text-xs text-gold-700 font-bold uppercase tracking-wider ml-1">
                      USD / año
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-400/40 text-plum-950 font-sans text-xs font-bold">
                      ~$27 USD al mes
                    </span>
                    <span className="text-xs font-body text-plum-600 font-light">
                      (o hasta 12 cuotas con tarjeta de crédito)
                    </span>
                  </div>
                </div>

                {/* 3 BLOQUES TEMÁTICOS (Card 2) */}
                <div className="space-y-5 pt-4 pb-6 border-t border-gold-400/35">
                  <div data-investment-block className="space-y-2.5 p-4 rounded-2xl bg-gold-500/10 border border-gold-400/35">
                    <div className="flex items-center gap-2 text-gold-700">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="type-label text-plum-950 tracking-[0.14em]">
                        1. Iniciación en Vivo Bonificada ($0 USD)
                      </span>
                    </div>
                    <ul className="space-y-2.5 pl-0.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-950/90">
                          <strong className="font-semibold text-plum-950">Iniciación en Vivo 100% bonificada:</strong> los 3 encuentros con Tamara, bitácora y todos los manuales incluidos.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-950/90">
                          <strong className="font-semibold text-gold-700">Grabaciones sin fecha de vencimiento</strong> (exclusivo del Pase Anual frente a 3 meses individual).
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div data-investment-block className="space-y-2.5 pt-2 border-t border-gold-400/25">
                    <div className="flex items-center gap-2 text-gold-700">
                      <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="type-label text-plum-950 tracking-[0.14em]">
                        2. Acompañamiento Durante Todo 2027
                      </span>
                    </div>
                    <ul className="space-y-2.5 pl-0.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">12 Updates Akáshicos y Astrológicos</strong> en vivo (energía y brújula mensual).
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">48 Meditaciones grupales en vivo</strong> todos los jueves.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">12 Cuadernos de Trabajo PDF</strong> con ejercicios prácticos mensuales.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">12 Círculos de Integración terapéutica</strong> en vivo.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div data-investment-block className="space-y-2.5 pt-2 border-t border-gold-400/25">
                    <div className="flex items-center gap-2 text-gold-700">
                      <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="type-label text-plum-950 tracking-[0.14em]">
                        3. Comunidad Privada & Prioridad
                      </span>
                    </div>
                    <ul className="space-y-2.5 pl-0.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          Acceso continuo a la <strong className="font-semibold text-plum-950">comunidad privada en Circle durante 12 meses</strong>.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-surface-action-gold text-text-on-gold flex items-center justify-center shrink-0 mt-1">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span className="type-body text-plum-600">
                          <strong className="font-semibold text-plum-950">Prioridad y condiciones exclusivas</strong> en futuros programas.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Callout Box */}
                <div className="mb-6 p-4 rounded-2xl bg-gold-500/12 border border-gold-400/40 type-body text-plum-950">
                  <strong className="font-semibold text-gold-700 block mb-1">
                    La opción más inteligente:
                  </strong>
                  Por solo <strong className="font-semibold">$174 USD de diferencia</strong> respecto a la iniciación suelta, aseguras un año entero de práctica y acompañamiento grupal.
                </div>
              </div>

              {/* CTA y Medios de Pago */}
              <div
                data-investment-footer
                className="mt-auto pt-6 border-t border-gold-400/35 flex flex-col gap-3 text-center"
              >
                <a
                  href={ctaHrefCard2}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 rounded-full bg-surface-action-gold hover:bg-surface-action-gold-hover text-text-on-gold font-sans text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 text-center cursor-pointer shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.98] whitespace-normal"
                >
                  QUIERO EL PASE ANUAL CON LA INICIACIÓN DE REGALO
                </a>

        <div className="flex flex-col items-center gap-1.5 pt-1">
          <span className="text-xs font-body text-plum-950/85 font-normal flex items-start sm:items-center justify-center gap-1.5 leading-snug">
            <Lock className="w-3.5 h-3.5 text-gold-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>Pago seguro a través de Circle · Facturación anual garantizada</span>
          </span>
          <PaymentMethodBadges variant="compact" align="center" />
        </div>
      </div>
    </article>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative w-full bg-surface-secondary text-text-primary py-20 sm:py-24 lg:py-28 overflow-x-clip border-t border-border-default ${className}`}
    >
      <InvestmentKinematicWrapper>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* 1. ENCABEZADO SUPERIOR CENTRADO */}
          <div data-investment-header className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
            <span className="type-label text-gold-700 mb-3 block">
              Inscripciones abiertas · Cupos limitados
            </span>

            <h2
              id={`${id}-heading`}
              className="type-h2 text-plum-950 mb-3"
            >
              Tu camino comienza aquí
            </h2>

            <p className="type-label text-gold-700/90 tracking-[0.14em] mb-4">
              {SCHEDULE_CONFIG.initiation.datesBadge}
            </p>

            <p className="type-lead text-plum-600 max-w-[48ch] mx-auto">
              Elige cómo deseas transitar tu proceso.
            </p>
          </div>

          {/* 2. SELECTOR TÁCTIL EN MOBILE + GRID 2 COLUMNAS EN DESKTOP */}
          <MobilePricingPlanSwitcher
            idPrefix="iniciacion-plan"
            desktopLayout="equal"
            annualLabel="Pase Anual"
            annualPrice="$324 USD"
            annualTag="Mejor inversión"
            quarterlyLabel="Solo Iniciación"
            quarterlyPrice="$150 USD"
            quarterlyCard={standaloneCard}
            annualCard={annualPassCard}
          />
        </div>
      </InvestmentKinematicWrapper>
    </section>
  );
}
