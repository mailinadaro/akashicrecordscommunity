import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/atoms/button";
import RichText from "@/components/ui/atoms/RichText";
import { TransformationKinematicWrapper } from "@/components/animations/TransformationKinematicWrapper";

/* =========================================================================
   DATOS DECLARATIVOS (ESPAÑOL NEUTRO PARA MÉXICO · APRENDIZAJES CONCRETOS)
   ========================================================================= */

interface LearningMilestone {
  roman: string;
  action: string;
  title: string;
  description: string;
}

const LEARNING_MILESTONES: LearningMilestone[] = [
  {
    roman: "I",
    action: "Comprender",
    title: "Qué son los Registros Akáshicos",
    description: "Sus **fundamentos y propósito** dentro de tu camino personal.",
  },
  {
    roman: "II",
    action: "Prepararte",
    title: "Abrir y cerrar tus Registros",
    description: "**Método estructurado**, espacio sagrado y oración de apertura y cierre.",
  },
  {
    roman: "III",
    action: "Conectar",
    title: "Vínculo con tus Maestros y Guías",
    description: "Conexión cercana y consciente con **tu equipo espiritual y tu alma**.",
  },
  {
    roman: "IV",
    action: "Reconocer",
    title: "Cómo recibes información",
    description: "Identificar tus **canales de percepción** y disolver dudas mentales.",
  },
  {
    roman: "V",
    action: "Preguntar",
    title: "Formular preguntas claras",
    description: "Orientar tus lecturas hacia **decisiones y situaciones cotidianas**.",
  },
  {
    roman: "VI",
    action: "Leer",
    title: "Realizar tus propias lecturas",
    description: "Practicar e integrar el método con **autonomía y confianza**.",
  },
];

/* =========================================================================
   COMPONENTE PRINCIPAL (RSC: SERVER COMPONENT PURO CON WRAPPER CINEMÁTICO)
   ========================================================================= */

export default function TransformationSection({
  id = "transformacion",
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <TransformationKinematicWrapper>
      <section
        id={id}
        data-transformation-section
        aria-labelledby="transformation-heading"
        className={`relative w-full bg-surface-page py-20 sm:py-24 lg:py-28 overflow-x-clip border-b border-border-default ${className}`}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div
            data-transformation-layout
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* COLUMNA IZQUIERDA: STICKY SIDEBAR EDITORIAL (5 Columnas en Desktop) */}
            <aside
              data-transformation-sticky
              className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col justify-between z-20"
            >
              <div>
                <h2
                  id="transformation-heading"
                  className="type-h2 text-plum-950 mb-4"
                >
                  De la curiosidad a la experiencia: aprende a abrir tus propios Registros
                </h2>

                <p className="type-lead text-plum-950/85 font-normal mb-4 max-w-[46ch]">
                  <RichText
                    text="**No necesitas un don especial ni saber canalizar.** Necesitas un método claro, guía y espacio para practicar."
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>

                <p className="type-body text-plum-600 mb-7 max-w-[46ch]">
                  Recorrerás un proceso progresivo para reconocer tus formas de percepción y ganar confianza en lo que recibes.
                </p>
              </div>

              {/* Sello de acompañamiento */}
              <div className="pt-5 border-t border-border-default">
                <span className="type-label text-gold-700 block mb-2">
                  Autonomía espiritual
                </span>
                <p className="type-body text-plum-600 max-w-[44ch]">
                  <RichText
                    text="Aprenderás a abrir y cerrar tus propios Registros para **consultar tu alma con total soberanía**."
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>
              </div>
            </aside>

            {/* COLUMNA DERECHA: RIEL DE TRANSFORMACIÓN (7 Columnas en Desktop) */}
            <div className="lg:col-span-7 flex flex-col gap-10 lg:gap-12 z-10">
              {/* BLOQUE A: DÍPTICO ALQUÍMICO (Antes vs Después) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* LÁMINA 1: ANTES */}
                <div
                  data-diptych-before
                  className="relative bg-surface-secondary border border-border-default p-6 sm:p-7 rounded-3xl flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-border-default">
                      <span className="type-label text-plum-600">Antes</span>
                      <span className="font-sans text-xs text-plum-600/80 font-medium">
                        Punto de partida
                      </span>
                    </div>

                    <h3 className="type-h3 text-plum-950/85 mb-3">
                      Curiosidad e incertidumbre
                    </h3>

                    <blockquote className="p-3.5 rounded-2xl bg-surface-tertiary/75 border-l-2 border-plum-600/50 type-body italic text-plum-950/80 mb-3">
                      «Quiero aprender, pero no sé cómo acceder ni reconocer lo que percibo.»
                    </blockquote>

                    <p className="type-body text-plum-600">
                      Dependes de lecturas externas y aparecen dudas al intentar sintonizar por tu cuenta.
                    </p>
                  </div>
                </div>

                {/* LÁMINA 2: DESPUÉS */}
                <div
                  data-diptych-after
                  className="relative bg-surface-page border-2 border-gold-400/70 p-6 sm:p-7 rounded-3xl shadow-lg shadow-plum-950/[0.06] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-border-default">
                      <span className="type-label text-gold-700 inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
                        Después
                      </span>
                      <span className="font-sans text-xs text-gold-700 font-semibold">
                        Resultado central
                      </span>
                    </div>

                    <h3 className="type-h3 text-plum-950 mb-3">
                      Autonomía y conexión propia
                    </h3>

                    <blockquote className="p-3.5 rounded-2xl bg-gold-500/10 border-l-2 border-gold-500 type-body italic text-plum-950 mb-3">
                      «Conozco el método, abro mis Registros y realizo mis propias lecturas.»
                    </blockquote>

                    <p className="type-body text-plum-600 mb-3">
                      <RichText
                        text="Cuentas con **protocolos, oraciones sagradas y práctica real** para conectar cuando lo necesites."
                        strongClassName="font-semibold text-plum-950"
                      />
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-sans text-gold-700 font-semibold pt-3 border-t border-border-default">
                    <Check className="w-4 h-4 text-gold-500 shrink-0" aria-hidden="true" />
                    <span>Método, claridad y soberanía personal</span>
                  </div>
                </div>
              </div>

              {/* BLOQUE B: LOS 6 HITOS DE APRENDIZAJE */}
              <div>
                <div className="mb-5">
                  <span className="type-label text-gold-700 block mb-1.5">
                    Al finalizar las tres semanas
                  </span>
                  <h3 className="type-h3 text-plum-950">
                    Habrás incorporado seis capacidades concretas
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {LEARNING_MILESTONES.map((milestone) => (
                    <article
                      key={milestone.roman}
                      data-milestone-card
                      className="relative bg-surface-secondary border border-border-default p-5 sm:p-6 rounded-3xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-baseline justify-between mb-2.5 pb-2 border-b border-border-default/70">
                          <span
                            data-milestone-numeral
                            className="font-display italic text-2xl text-gold-700 font-normal"
                          >
                            {milestone.roman}.
                          </span>
                          <span className="type-label text-gold-700">
                            {milestone.action}
                          </span>
                        </div>

                        <h4 className="font-display italic text-lg sm:text-xl text-plum-950 font-medium leading-snug mb-1.5">
                          {milestone.title}
                        </h4>

                        <p className="type-body text-plum-600">
                          <RichText
                            text={milestone.description}
                            strongClassName="font-semibold text-plum-950"
                          />
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* CIERRE EDITORIAL CON ACCIÓN */}
              <div
                data-transformation-seal
                className="rounded-3xl border border-gold-400/35 bg-surface-tertiary/70 py-7 px-6 sm:px-8 text-center"
              >
                <p className="type-h3 text-plum-950 mb-2">
                  Descubre el camino paso a paso en los tres capítulos
                </p>
                <p className="type-body text-plum-600 max-w-[48ch] mx-auto mb-5">
                  Avanzarás progresivamente, incorporando herramientas y llevándolas a tu propia experiencia.
                </p>

                <Link href="#itinerarios" className="inline-block">
                  <Button
                    variant="primary"
                    size="default"
                    className="rounded-full bg-plum-950 hover:bg-plum-950/90 text-white px-7 py-3 shadow-md shadow-plum-950/20 font-semibold uppercase tracking-[0.14em] flex items-center gap-2 group transition-all text-xs"
                  >
                    <span>Explorar capítulos</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </TransformationKinematicWrapper>
  );
}
