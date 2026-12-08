import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
  noteText?: string;
  steps?: ItineraryStep[];
}

const DEFAULT_STEPS: ItineraryStep[] = [
  {
    dayNumber: "01",
    eyebrow: "Semana 01 · El Umbral",
    title: "Aprende el método y prepara tu conexión",
    description:
      "Preparas tu espacio interno y externo para abrir tus **Registros Akáshicos** con bases claras.",
    image: "/timeline/umbral.jpg",
    imageAlt: "El Umbral: preparación del espacio sagrado y fundamentos",
  },
  {
    dayNumber: "02",
    eyebrow: "Semana 02 · La Exploración",
    title: "Practica y reconoce tu forma de recibir",
    description:
      "Calibras cómo percibes la información y atraviesas las dudas iniciales con **práctica guiada**.",
    image: "/timeline/astrolabio.jpg",
    imageAlt: "La Exploración: calibración de la percepción y oración sagrada",
  },
  {
    dayNumber: "03",
    eyebrow: "Semana 03 · La Integración",
    title: "Integra lo aprendido en tus lecturas",
    description:
      "Realizas tu **lectura personal completa** y diseñas una rutina propia para continuar.",
    image: "/timeline/libro.jpg",
    imageAlt: "La Integración: lecturas personales completas y mapa de práctica",
  },
];

export default function TimelineItinerary({
  id = "propuesta",
  heading = "No es solo una oración. Es una práctica real.",
  subheading = "Aprender a abrir tus Registros requiere **tiempo, guía y práctica entre encuentros** para integrar lo vivido antes de avanzar.",
  noteText = "Llegas a cada encuentro con **experiencia propia**, no solo teoría.",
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
          className="w-full lg:h-[185svh] grid grid-cols-1 lg:grid-cols-12 relative"
        >
          {/* Pilar 1: Columna Lateral Sticky en Desktop (4 Columnas · blindada para 720p) */}
          <aside className="lg:col-span-4 px-5 py-12 sm:px-8 sm:py-14 lg:px-8 lg:py-8 xl:px-11 xl:py-10 lg:sticky lg:top-0 lg:h-[100dvh] flex flex-col justify-between gap-6 z-20 bg-surface-lavender lg:border-r border-border-default">
            <div>
              <h2
                id="timeline-propuesta-heading"
                className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[clamp(1.85rem,2.45vw,2.55rem)] leading-[1.14] tracking-[-0.02em] pb-1 text-plum-950 mb-3.5"
              >
                {heading}
              </h2>

              {subheading && (
                <p className="type-body text-plum-600 max-w-[42ch]">
                  <RichText
                    text={subheading}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>
              )}
            </div>

            {/* Bloque Diferencial Inferior Compacto */}
            <div className="pt-5 border-t border-border-default">
              <div className="flex flex-wrap gap-2 mb-3.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-page border border-border-default type-label text-plum-950 tracking-[0.12em]">
                  3 semanas
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-page border border-border-default type-label text-plum-950 tracking-[0.12em]">
                  3 sábados en vivo
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-page border border-border-default type-label text-plum-950 tracking-[0.12em]">
                  10 h 30 min
                </span>
              </div>

              {noteText && (
                <p className="type-body text-plum-600 max-w-[40ch] mb-4">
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
                  className="rounded-full bg-plum-950 hover:bg-plum-950/90 text-white text-xs px-6 py-3 h-auto shadow-sm shadow-plum-950/20 font-semibold uppercase tracking-[0.14em] flex items-center gap-2 group transition-all whitespace-nowrap"
                >
                  <span>Ver el programa completo</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 shrink-0"
                    aria-hidden="true"
                  />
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
                  className="px-4 py-8 sm:p-6 lg:p-7 w-full flex flex-col gap-4 sm:gap-5"
                >
                  {steps.map((step, idx) => (
                    <article
                      key={`step-${step.dayNumber}-${idx}`}
                      data-itinerary-item={idx}
                      className="w-full overflow-hidden lg:min-h-[34vh] relative bg-surface-page border border-border-default shadow-xs rounded-3xl transition-all flex flex-col justify-center"
                    >
                      {/* Imagen contextual por etapa solo en mobile (< lg) */}
                      {step.image && (
                        <div className="lg:hidden relative w-full h-44 sm:h-52 overflow-hidden bg-plum-950 shrink-0">
                          <Image
                            src={step.image}
                            alt={step.imageAlt || step.title}
                            fill
                            sizes="100vw"
                            className="object-cover object-center"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent pointer-events-none"
                          />
                        </div>
                      )}

                      <div className="p-5 sm:p-7 flex flex-col justify-center">
                        {step.eyebrow && (
                          <span className="type-label text-gold-700 block mb-2">
                            {step.eyebrow}
                          </span>
                        )}

                        <h3 className="type-h3 text-plum-950 pb-2">
                          {step.title}
                        </h3>

                        <p className="type-body text-plum-600 max-w-[40ch]">
                          <RichText
                            text={step.description}
                            strongClassName="font-semibold text-plum-950"
                          />
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Sub-columna 2: Panel Visual Fotográfico (solo Desktop; en mobile cada card lleva su imagen) */}
              <div
                data-itinerary-media-column
                className="hidden lg:block lg:w-1/2 lg:h-full relative overflow-hidden bg-plum-950"
              >
                {steps.map((step, idx) => (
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
                        <p className="type-h3 text-plum-950">{step.title}</p>
                      </div>
                    )}
                    <div
                      data-media-overlay
                      className="absolute inset-0 bg-plum-950/20 pointer-events-none opacity-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </TimelineItineraryCinematicWrapper>
  );
}
