import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/atoms/button";
import RichText from "@/components/ui/atoms/RichText";
import { TimelineItineraryCinematicWrapper } from "@/components/animations/TimelineItineraryCinematicWrapper";

export interface ItineraryStep {
  dayNumber: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  image?: string | StaticImageData;
  imageAlt?: string;
}

interface TimelineItineraryProps {
  id?: string;
  heading?: string;
  subheading?: string;
  noteTitle?: string;
  noteText?: string;
  steps?: ItineraryStep[];
}

const DEFAULT_STEPS: ItineraryStep[] = [
  {
    dayNumber: "01",
    eyebrow: "Etapa 01 · El Umbral",
    title: "Aprende el método y prepara tu conexión",
    description:
      "Conocerás los **fundamentos de los Registros Akáshicos**, prepararás tu espacio sagrado y darás tu primer paso con tus Maestros y Guías.",
    image: "/timeline/umbral.jpg",
    imageAlt: "El Umbral — Preparación del espacio sagrado y fundamentos",
  },
  {
    dayNumber: "02",
    eyebrow: "Etapa 02 · La Exploración",
    title: "Practica y reconoce tu forma de recibir",
    description:
      "Aprenderás la **oración de apertura y cierre**, explorarás tus formas de percepción y harás ejercicios guiados de canalización.",
    image: "/timeline/astrolabio.jpg",
    imageAlt: "La Exploración — Calibración de la percepción y oración sagrada",
  },
  {
    dayNumber: "03",
    eyebrow: "Etapa 03 · La Integración",
    title: "Integra lo aprendido y realiza tus lecturas",
    description:
      "Trabajarás con **preguntas profundas, interpretación de mensajes** y una lectura personal completa para sostener tu práctica.",
    image: "/timeline/libro.jpg",
    imageAlt: "La Integración — Lecturas personales completas y mapa de práctica",
  },
];

export default function TimelineItinerary({
  id = "propuesta",
  heading = "No se trata solo de aprender una oración. Se trata de incorporar una práctica.",
  subheading = "Aprender a abrir tus Registros Akáshicos merece **tiempo, guía y práctica**. Por eso diseñamos una experiencia de **tres semanas** con encuentros en vivo y ejercicios entre jornadas.",
  noteTitle = "¿Por qué tres semanas?",
  noteText = "Para que no acumules solo información: tendrás espacio para **practicar entre encuentros** y llegar a cada etapa con experiencia real.",
  steps = DEFAULT_STEPS,
}: TimelineItineraryProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <TimelineItineraryCinematicWrapper>
      <section
        id={id}
        data-itinerary-section
        aria-labelledby="timeline-propuesta-heading"
        className="w-full bg-surface-lavender text-text-primary relative border-b border-border-default overflow-x-clip"
      >
        <div
          data-itinerary-layout
          className="w-full lg:h-[225svh] grid grid-cols-1 lg:grid-cols-12 relative"
        >
          {/* Pilar 1: Columna Lateral Sticky en Desktop (4 Columnas) */}
          <aside className="lg:col-span-4 px-5 py-14 sm:px-8 sm:py-16 lg:p-10 xl:p-12 lg:sticky lg:top-0 lg:h-[100dvh] flex flex-col justify-between z-20 bg-surface-lavender lg:border-r border-border-default">
            <div>
              <h2
                id="timeline-propuesta-heading"
                className="type-h2 text-plum-950 mb-4"
              >
                {heading}
              </h2>

              {subheading && (
                <p className="type-body text-plum-600 max-w-[46ch]">
                  <RichText
                    text={subheading}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>
              )}
            </div>

            {/* Módulo Diferencial Inferior con Métricas */}
            <div className="mt-8 lg:mt-0 pt-6 border-t border-border-default">
              {noteTitle && (
                <h3 className="type-h3 text-plum-950 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
                  <span>{noteTitle}</span>
                </h3>
              )}

              {/* Cápsulas de métricas */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-page border border-border-default type-label text-plum-950 tracking-[0.12em]">
                  3 semanas
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-page border border-border-default type-label text-plum-950 tracking-[0.12em]">
                  3 encuentros
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-page border border-border-default type-label text-plum-950 tracking-[0.12em]">
                  10 h 30 min en vivo
                </span>
              </div>

              {noteText && (
                <p className="type-body text-plum-600 max-w-[44ch] mb-5">
                  <RichText
                    text={noteText}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>
              )}

              <Link href="#itinerarios" className="inline-block">
                <Button
                  variant="primary"
                  size="default"
                  className="rounded-full bg-plum-950 hover:bg-plum-950/90 text-white text-xs px-6 py-3 shadow-sm shadow-plum-950/20 font-semibold uppercase tracking-[0.14em] flex items-center gap-2 group transition-all"
                >
                  <span>Conoce los capítulos</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </aside>

          {/* Pilar 2: Marco Unificado Sticky en Desktop (8 Columnas) */}
          <div className="lg:col-span-8 lg:sticky lg:top-0 lg:h-[100dvh] flex items-center z-10">
            <div
              data-itinerary-frame
              className="w-full overflow-hidden flex flex-col lg:flex-row lg:h-[100dvh] relative"
            >
              {/* Sub-columna 1: Riel de Narrativa de Texto */}
              <div
                data-itinerary-text-column
                className="w-full lg:w-1/2 h-auto lg:h-full relative overflow-hidden flex flex-col bg-surface-secondary"
              >
                <div
                  data-itinerary-track
                  className="p-4 sm:p-6 lg:p-8 w-full flex flex-col gap-4 sm:gap-5"
                >
                  {steps.map((step, idx) => {
                    const formattedDay = String(step.dayNumber).padStart(2, "0");

                    return (
                      <article
                        key={`step-${step.dayNumber}-${idx}`}
                        data-itinerary-item={idx}
                        className="w-full p-6 sm:p-8 flex flex-col justify-center lg:min-h-[42vh] relative bg-surface-page border border-border-default shadow-xs rounded-3xl transition-all"
                      >
                        {step.eyebrow && (
                          <span className="type-label text-gold-700 block mb-2">
                            {step.eyebrow}
                          </span>
                        )}

                        <span
                          data-step-number
                          className="text-4xl lg:text-5xl font-display italic select-none block mb-2 tracking-tight text-gold-700 font-light leading-none"
                        >
                          {formattedDay}
                        </span>

                        <h3 className="type-h3 text-plum-950 pb-2">
                          {step.title}
                        </h3>

                        <p className="type-body text-plum-600 max-w-[44ch]">
                          <RichText
                            text={step.description}
                            strongClassName="font-semibold text-plum-950"
                          />
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Sub-columna 2: Stack de Panel Visual Fotográfico */}
              <div
                data-itinerary-media-column
                className="lg:block lg:w-1/2 h-64 sm:h-80 lg:h-full relative overflow-hidden bg-plum-950"
              >
                {steps.map((step, idx) => {
                  return (
                    <div
                      key={`media-${step.dayNumber}-${idx}`}
                      data-media-card={idx}
                      className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center bg-plum-950 lg:border-l border-border-default"
                      style={{ clipPath: "inset(0% 0px)" }}
                    >
                      {step.image ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={step.image}
                            alt={step.imageAlt || step.title}
                            fill
                            sizes="(min-width: 1024px) 38vw, 100vw"
                            priority={idx === 0}
                            className="object-cover object-center"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-plum-950/40 via-transparent to-transparent pointer-events-none" />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-8 border border-border-default bg-surface-page max-w-sm rounded-3xl shadow-xs">
                          <span className="font-display italic text-5xl text-gold-700/40 mb-4">
                            {String(step.dayNumber).padStart(2, "0")}
                          </span>
                          <p className="type-h3 text-plum-950">
                            {step.title}
                          </p>
                        </div>
                      )}
                      <div
                        data-media-overlay
                        className="absolute inset-0 bg-plum-950/20 pointer-events-none opacity-0"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </TimelineItineraryCinematicWrapper>
  );
}
