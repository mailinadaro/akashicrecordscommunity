import React from "react";
import { BookOpen, Heart, Eye, Sparkle, RefreshCw } from "lucide-react";
import RichText from "@/components/ui/atoms/RichText";
import { ScrollytellingCanvasWrapper } from "@/components/animations/ScrollytellingCanvasWrapper";
import gifFrames3 from "@/data/gifFrames3.json";

/* =========================================================================
   DATOS DECLARATIVOS (ESPAÑOL NEUTRO PARA MÉXICO · 5 EJES DE PRÁCTICA)
   ========================================================================= */

interface PracticePillar {
  id: string;
  numeral: string;
  name: string;
  action: string;
  description: string;
  IconComponent: React.ComponentType<{ className?: string }>;
}

const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: "pillar-conexion",
    numeral: "01",
    name: "Conexión",
    action: "Preparar tu espacio y altar",
    description: "Dedicar pausas a **conectar contigo** y consagrar tu espacio sagrado.",
    IconComponent: Heart,
  },
  {
    id: "pillar-percepcion",
    numeral: "02",
    name: "Percepción",
    action: "Reconocer cómo recibes",
    description: "Familiarizarte con tus **canales sutiles** y tu forma de recibir mensajes.",
    IconComponent: Eye,
  },
  {
    id: "pillar-practica",
    numeral: "03",
    name: "Práctica",
    action: "Aplicar las herramientas",
    description: "Llevar a tu vida cotidiana las **oraciones y pasos** aprendidos.",
    IconComponent: Sparkle,
  },
  {
    id: "pillar-integracion",
    numeral: "04",
    name: "Integración",
    action: "Registrar tus experiencias",
    description: "Escribir en tu **bitácora diaria** para observar avances reales.",
    IconComponent: BookOpen,
  },
  {
    id: "pillar-continuidad",
    numeral: "05",
    name: "Continuidad",
    action: "Construir una rutina propia",
    description: "Establecer un **hábito espiritual sereno** y sostenible en el tiempo.",
    IconComponent: RefreshCw,
  },
];

/* =========================================================================
   COMPONENTE PRINCIPAL (SCROLLYTELLING UNIFICADO CON GIFF 3 · 300 FOTOGRAMAS)
   ========================================================================= */

export default function TwentyOneDaysPracticeSection({
  id = "practica-21-dias",
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby="twenty-one-days-heading"
      className={`relative w-full bg-surface-tertiary overflow-x-clip overflow-y-visible border-b border-border-default ${className}`}
    >
      {/* MOTOR DE SCROLLYTELLING CONTEXTUAL (h-[260vh]) */}
      <ScrollytellingCanvasWrapper
        folder="giff 3"
        frames={gifFrames3}
        theme="light"
        scrollHeight="h-[260vh]"
      >
        <div className="relative w-full h-full flex items-center justify-center pointer-events-auto">
          <div className="grid grid-cols-1 grid-rows-1 items-center justify-center w-full max-w-4xl mx-auto px-4 sm:px-6">
            {/* ACTO 1: Apertura & Filosofía */}
            <div
              data-scrolly-act="1"
              className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center py-6"
            >
              <div className="bg-surface-page/94 backdrop-blur-md border border-border-default p-6 sm:p-9 rounded-3xl shadow-xl shadow-plum-950/10 max-w-2xl mx-auto">
                <h2
                  id="twenty-one-days-heading"
                  className="type-h2 text-plum-950 mb-3"
                >
                  21 días para llevar lo aprendido a tu propia experiencia
                </h2>

                <p className="font-display italic text-lg sm:text-xl text-gold-700 font-medium mb-3">
                  «La conexión se aprende. La confianza se construye practicando.»
                </p>

                <p className="type-body text-plum-600 max-w-[50ch] mx-auto mb-5">
                  <RichText
                    text="Entre encuentros contarás con un **espacio asincrónico a tu ritmo** para explorar e integrar, sin clases diarias adicionales."
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>

                <div className="inline-flex flex-wrap items-center justify-center gap-2 max-w-full px-4 py-1.5 rounded-full bg-surface-secondary border border-border-default text-xs font-sans text-plum-950">
                  <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0" />
                  <span>
                    <strong className="font-semibold">Recorrido asincrónico:</strong> avanzas a tu ritmo.
                  </span>
                </div>

                <div className="mt-5 type-label text-gold-700 flex items-center justify-center gap-1.5">
                  <span>Desliza para abrir la bitácora</span>
                  <span className="animate-bounce">↓</span>
                </div>
              </div>
            </div>

            {/* ACTO 2: Los 5 Ejes de Trabajo */}
            <div
              data-scrolly-act="2"
              className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center py-4 min-w-0 w-full"
            >
              <div className="inline-block bg-surface-page/94 backdrop-blur-md px-5 py-2 rounded-full border border-border-default shadow-sm mb-5">
                <h3 className="type-h3 text-plum-950">
                  Cinco ejes para estos 21 días
                </h3>
              </div>

              {/* Mobile: carrusel horizontal compacto para no desbordar 100dvh; Desktop: grid 3 cols */}
              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full max-w-4xl overflow-x-auto sm:overflow-visible overscroll-x-contain snap-x snap-mandatory sm:snap-none pb-2 sm:pb-0 text-left mb-4">
                {PRACTICE_PILLARS.map((pillar) => {
                  const Icon = pillar.IconComponent;
                  return (
                    <article
                      key={pillar.id}
                      className="snap-center shrink-0 w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none bg-surface-page/95 backdrop-blur-md border border-border-default p-4 sm:p-5 rounded-2xl shadow-sm flex items-start gap-3"
                    >
                      <div className="shrink-0 w-9 h-9 rounded-xl bg-gold-500/12 border border-gold-400/30 flex items-center justify-center text-gold-700 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-baseline justify-between gap-2 mb-0.5">
                          <h4 className="font-display italic text-lg text-plum-950 font-medium leading-snug">
                            {pillar.name}
                          </h4>
                          <span className="type-label text-gold-700">
                            {pillar.numeral}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-gold-700 font-semibold mb-1 leading-tight">
                          {pillar.action}
                        </p>
                        <p className="type-body text-plum-600">
                          <RichText
                            text={pillar.description}
                            strongClassName="font-semibold text-plum-950"
                          />
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="inline-flex bg-surface-page/92 backdrop-blur-md px-4 py-1.5 rounded-full border border-border-default type-label text-gold-700 items-center justify-center gap-1.5 mx-auto">
                <span>Continúa bajando</span>
                <span className="animate-bounce">↓</span>
              </div>
            </div>

            {/* ACTO 3: La Bitácora & Fases de Recorrido */}
            <div
              data-scrolly-act="3"
              className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center py-4"
            >
              <div className="bg-surface-page/94 backdrop-blur-md border border-border-default p-6 sm:p-9 rounded-3xl shadow-xl shadow-plum-950/10 max-w-2xl mx-auto">
                <span className="type-label text-gold-700 block mb-2">
                  Digital e imprimible
                </span>

                <h3 className="type-h3-stage text-plum-950 mb-3">
                  Tu compañera diaria: la Bitácora de Integración
                </h3>

                <p className="type-body text-plum-600 max-w-[50ch] mx-auto mb-5">
                  <RichText
                    text="Recibirás una **bitácora con ejercicios breves** para registrar tus lecturas, percepciones y avances."
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>

                {/* Síntesis Visual de las 3 Semanas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-5 text-left">
                  <div className="bg-surface-secondary border border-border-default p-3.5 rounded-2xl">
                    <span className="type-label text-gold-700 block mb-1">
                      Días 01–07
                    </span>
                    <h4 className="font-display italic text-lg text-plum-950 font-medium leading-snug">
                      Conectar
                    </h4>
                    <p className="type-body text-plum-600">
                      Altar y sintonización inicial.
                    </p>
                  </div>
                  <div className="bg-surface-secondary border border-border-default p-3.5 rounded-2xl">
                    <span className="type-label text-gold-700 block mb-1">
                      Días 08–14
                    </span>
                    <h4 className="font-display italic text-lg text-plum-950 font-medium leading-snug">
                      Explorar
                    </h4>
                    <p className="type-body text-plum-600">
                      Percepción y oración sagrada.
                    </p>
                  </div>
                  <div className="bg-surface-secondary border border-border-default p-3.5 rounded-2xl">
                    <span className="type-label text-gold-700 block mb-1">
                      Días 15–21
                    </span>
                    <h4 className="font-display italic text-lg text-plum-950 font-medium leading-snug">
                      Integrar
                    </h4>
                    <p className="type-body text-plum-600">
                      Lecturas y rutina propia.
                    </p>
                  </div>
                </div>

                <blockquote className="font-display italic text-base sm:text-lg text-plum-950 max-w-[46ch] mx-auto leading-snug border-t border-border-default pt-4">
                  «Aprender a abrir tus Registros es el comienzo. Practicar es lo que transforma la experiencia en camino.»
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </ScrollytellingCanvasWrapper>
    </section>
  );
}
