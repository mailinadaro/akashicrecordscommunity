import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, BookOpen } from "lucide-react";
import ItinerariesKinematicWrapper from "@/components/animations/ItinerariesKinematicWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { Button } from "@/components/ui/atoms/button";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";

export interface ChapterItem {
  readonly id: string;
  readonly chapter: string;
  readonly numeral: string;
  readonly title: string;
  readonly date: string;
  readonly description: string;
  readonly topics: readonly string[];
  readonly takeaway: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly seasonKey: string;
}

const CHAPTERS: readonly ChapterItem[] = [
  {
    id: "capitulo-1",
    chapter: "ENCUENTRO I",
    numeral: "I",
    title: "Recordar y conectar",
    date: `${SCHEDULE_CONFIG.initiation.sessions[0].dateLabel} · ${SCHEDULE_CONFIG.initiation.sessions[0].timeShortLabel}`,
    description:
      "Conoces los **fundamentos de los Registros Akáshicos** y preparas tu espacio de conexión.",
    topics: [
      "**Fundamentos** del campo de los Registros",
      "**Maestros y Guías:** meditación de conexión",
      "**Espacio sagrado:** preparación y altar",
      "**Autonomía espiritual** para tu práctica",
    ],
    takeaway:
      "Tu **primera experiencia de conexión** y bases claras para practicar.",
    image: "/jornadas/jornada1.jpg",
    imageAlt: "Capítulo I: Recordar y conectar",
    seasonKey: "capitulo-1",
  },
  {
    id: "capitulo-2",
    chapter: "ENCUENTRO II",
    numeral: "II",
    title: "Escuchar y calibrar",
    date: `${SCHEDULE_CONFIG.initiation.sessions[1].dateLabel} · ${SCHEDULE_CONFIG.initiation.sessions[1].timeShortLabel}`,
    description:
      "Aprendes la **oración de apertura y cierre** y reconoces tu forma personal de percibir.",
    topics: [
      "**Dudas y resistencias** al canalizar",
      "**Oración sagrada** de apertura y cierre",
      "**Sintonización** con el mantra ANAHIÚ",
      "**Escritura automática** y primera lectura",
    ],
    takeaway:
      "Claridad sobre **cómo percibes** y tus primeros pasos leyendo.",
    image: "/jornadas/jornada2.jpg",
    imageAlt: "Capítulo II: Escuchar y calibrar",
    seasonKey: "capitulo-2",
  },
  {
    id: "capitulo-3",
    chapter: "ENCUENTRO III",
    numeral: "III",
    title: "Integrar y sostener",
    date: `${SCHEDULE_CONFIG.initiation.sessions[2].dateLabel} · ${SCHEDULE_CONFIG.initiation.sessions[2].timeShortLabel}`,
    description:
      "Practicas una **lectura personal completa** y defines tu rutina de continuidad.",
    topics: [
      "**Preguntas profundas** con sentido práctico",
      "**Interpretación** clara de los mensajes",
      "**Lectura personal completa** en vivo",
      "**Mapa de Práctica Espiritual** y cierre",
    ],
    takeaway:
      "Una **lectura completa** y tu mapa para sostener el hábito.",
    image: "/jornadas/jornada3.jpg",
    imageAlt: "Capítulo III: Integrar y sostener",
    seasonKey: "capitulo-3",
  },
];

export default function ItinerariesListing({
  id = "itinerarios",
  className = "",
  items = CHAPTERS,
  sectionTitle = "Tu camino de iniciación, paso a paso",
  sectionSubtitle = "Tres sábados en vivo para **aprender, experimentar y realizar** tus propias lecturas.",
}: {
  readonly id?: string;
  readonly className?: string;
  readonly items?: readonly ChapterItem[];
  readonly sectionTitle?: string;
  readonly sectionSubtitle?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby="itinerarios-heading"
      className={`relative w-full bg-plum-950 text-white pt-16 sm:pt-20 lg:pt-24 pb-16 lg:pb-0 border-y border-gold-400/20 overflow-x-clip ${className}`}
    >
      {/* ENCABEZADO EDITORIAL INTEGRADO SOBRE PLUM (con métricas de formato absorbidas) */}
      <div className="relative z-10 mx-auto mb-10 lg:mb-14 max-w-4xl px-4 sm:px-6 text-center">
        <h2 id="itinerarios-heading" className="type-h2 text-white mb-3">
          {sectionTitle}
        </h2>

        {sectionSubtitle && (
          <p className="type-lead text-white/80 max-w-[48ch] mx-auto mb-6">
            <RichText
              text={sectionSubtitle}
              strongClassName="font-semibold text-gold-200"
            />
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-gold-400/30 type-label text-gold-200 tracking-[0.12em]">
            3 semanas
          </span>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-gold-400/30 type-label text-gold-200 tracking-[0.12em]">
            3 sábados en vivo
          </span>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-gold-400/30 type-label text-gold-200 tracking-[0.12em]">
            10 h 30 min en vivo
          </span>
        </div>
      </div>

      {/* CONTENEDOR CINEMÁTICO FULL WIDTH (Flujo flex en mobile, sticky 100dvh en desktop) */}
      <div className="relative z-10 w-full px-0">
        <ItinerariesKinematicWrapper>
          <div className="relative w-full flex flex-col gap-5 lg:gap-0 px-4 sm:px-6 lg:px-0">
            {items.map((item, index) => {
              const isLastChapter = index === items.length - 1;

              return (
                <article
                  key={item.id}
                  data-itinerary-card
                  data-season-key={item.seasonKey}
                  className="relative w-full lg:min-h-[100dvh] lg:sticky lg:top-0"
                  style={{ zIndex: index + 1 }}
                >
                  <div className="group relative w-full lg:min-h-[100dvh] overflow-hidden rounded-3xl lg:rounded-none bg-plum-950 border border-gold-500/25 lg:border-x-0 shadow-2xl flex flex-col justify-center">
                    {/* Imagen de fondo */}
                    <div className="absolute inset-0 w-full h-full">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        priority={index === 0}
                        sizes="100vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Gradiente cinemático de alto contraste editorial */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/88 via-60% to-plum-950/60 pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Capa de contenido centrada verticalmente con reserva libre para WhatsApp */}
                    <div
                      data-card-layer
                      className="relative z-10 flex flex-col justify-center gap-6 lg:gap-10 p-6 sm:p-9 lg:px-16 lg:pt-12 lg:pb-24 xl:px-20 max-w-6xl mx-auto w-full"
                    >
                      {/* BLOQUE SUPERIOR: Metadato + Título limpio */}
                      <div className="max-w-3xl">
                        <div className="inline-flex flex-wrap items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full bg-plum-950/85 border border-gold-400/45 text-gold-300 type-label tracking-[0.14em] mb-3.5 shadow-lg backdrop-blur-md">
                        
                          <span>
                            {item.chapter} · {item.date}
                          </span>
                        </div>

                        <h3 className="type-h3-stage lg:text-5xl text-white drop-shadow-xl">
                          {item.title}
                        </h3>
                      </div>

                      {/* BLOQUE DE CONTENIDO: 2 Columnas equilibradas */}
                      <div data-card-content className="w-full">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                          {/* Columna Izquierda: Propósito, "Te llevas" y CTA único en Capítulo III */}
                          <div className="lg:col-span-6 flex flex-col text-left max-w-[46ch]">
                            <p className="type-lead text-white/95 mb-5 drop-shadow-md">
                              <RichText
                                text={item.description}
                                strongClassName="font-semibold text-gold-200"
                              />
                            </p>

                            <div className="p-4 rounded-2xl bg-plum-950/85 border-l-2 border-gold-400 type-body text-white/95 backdrop-blur-md shadow-xl">
                              <span className="type-label text-gold-400 block mb-1">
                                Te llevas
                              </span>
                              <p className="text-white/95">
                                <RichText
                                  text={item.takeaway}
                                  strongClassName="font-semibold text-white"
                                />
                              </p>
                            </div>

                            {isLastChapter && (
                              <div className="mt-6">
                                <Link
                                  href="#inscripcion"
                                  className="inline-block w-full sm:w-auto"
                                >
                                  <Button
                                    variant="glass"
                                    size="default"
                                    className="group/cta w-full sm:w-auto px-7 py-3.5 h-auto text-xs font-bold tracking-[0.14em] uppercase bg-surface-action-gold hover:bg-surface-action-gold-hover text-text-on-gold border border-gold-400/60 transition-all duration-300 shadow-2xl gap-2 cursor-pointer rounded-full justify-center whitespace-nowrap"
                                  >
                                    <span>Inscribirme a la Iniciación</span>
                                    <ArrowRight
                                      className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover/cta:translate-x-1 text-plum-950 shrink-0"
                                      aria-hidden="true"
                                    />
                                  </Button>
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Columna Derecha: 4 ejes breves y escaneables */}
                          <div className="lg:col-span-6 bg-plum-950/85 backdrop-blur-md border border-gold-400/35 p-5 sm:p-6 rounded-3xl shadow-2xl">
                            <span className="type-label text-gold-300 block mb-3.5">
                              En este encuentro trabajas
                            </span>
                            <ul className="space-y-2.5 type-body text-white/95">
                              {item.topics.map((topic) => (
                                <li
                                  key={topic}
                                  className="flex items-start gap-2.5"
                                >
                                  <Check
                                    className="w-4 h-4 text-gold-400 shrink-0 mt-1"
                                    aria-hidden="true"
                                  />
                                  <span className="leading-snug">
                                    <RichText
                                      text={topic}
                                      strongClassName="font-semibold text-gold-200"
                                    />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </ItinerariesKinematicWrapper>
      </div>
    </section>
  );
}
