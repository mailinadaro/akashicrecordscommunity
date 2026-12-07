import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, BookOpen } from "lucide-react";
import ItinerariesKinematicWrapper from "@/components/animations/ItinerariesKinematicWrapper";
import RichText from "@/components/ui/atoms/RichText";
import { Button } from "@/components/ui/atoms/button";

export interface ChapterItem {
  id: string;
  chapter: string;
  numeral: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  topics: string[];
  takeaway: string;
  image: string;
  imageAlt: string;
  seasonKey: string;
}

const CHAPTERS: ChapterItem[] = [
  {
    id: "capitulo-1",
    chapter: "CAPÍTULO I",
    numeral: "I",
    title: "Capítulo I — Recordar y conectar",
    subtitle: "Abre el espacio para conectar con tus Registros",
    date: "Sábado 16 de enero de 2027 · 10:00 a 13:30 h (México)",
    description:
      "Conocerás **qué son los Registros Akáshicos**, sus fundamentos y cómo preparar tu espacio interno y externo.",
    topics: [
      "**Fundamentos** de los Registros Akáshicos y este campo de información.",
      "Autonomía espiritual y conexión con tu propia alma.",
      "Reconocimiento de tus **Maestros y Guías** espirituales.",
      "Preparación para acceder a tus Registros.",
      "Meditación guiada y viaje de conexión con tus Guías.",
      "Creación y consagración de tu **espacio sagrado y altar**.",
    ],
    takeaway:
      "Una **primera experiencia de conexión** y las bases claras para continuar tu aprendizaje.",
    image: "/jornadas/jornada1.jpg",
    imageAlt: "Capítulo I — Recordar y conectar",
    seasonKey: "capitulo-1",
  },
  {
    id: "capitulo-2",
    chapter: "CAPÍTULO II",
    numeral: "II",
    title: "Capítulo II — Escuchar y calibrar",
    subtitle: "Reconoce cómo recibes la información",
    date: "Sábado 23 de enero de 2027 · 10:00 a 13:30 h (México)",
    description:
      "Profundizarás en el proceso de apertura, tus **canales de percepción** y el trabajo sobre dudas y resistencias mentales.",
    topics: [
      "**Resistencias mentales**, miedos y dudas al canalizar.",
      "Formas de percepción y recepción de información.",
      "**Oración sagrada** de apertura y cierre de los Registros.",
      "Sintonización con el mantra ANAHIÚ.",
      "Ejercicios de percepción y escritura automática.",
      "Prácticas guiadas y tu **primera lectura personal**.",
    ],
    takeaway:
      "Herramientas para **reconocer cómo percibes** y dar tus primeros pasos leyendo tus propios Registros.",
    image: "/jornadas/jornada2.jpg",
    imageAlt: "Capítulo II — Escuchar y calibrar",
    seasonKey: "capitulo-2",
  },
  {
    id: "capitulo-3",
    chapter: "CAPÍTULO III",
    numeral: "III",
    title: "Capítulo III — Integrar y sostener",
    subtitle: "Lleva lo aprendido a tu vida cotidiana",
    date: "Sábado 30 de enero de 2027 · 10:00 a 13:30 h (México)",
    description:
      "Practicarás **lecturas completas**, aprenderás a formular preguntas profundas y a diseñar tu rutina espiritual.",
    topics: [
      "Cómo formular **preguntas profundas** y significativas.",
      "Recibir, interpretar y relacionar los mensajes con tu vida.",
      "Práctica guiada de **lectura personal completa**.",
      "Integración de tu experiencia y diseño de rutina.",
      "Creación de tu **Mapa de Práctica Espiritual** y cierre grupal.",
    ],
    takeaway:
      "Una **lectura personal completa** y tu mapa listo para sostener una práctica autónoma.",
    image: "/jornadas/jornada3.jpg",
    imageAlt: "Capítulo III — Integrar y sostener",
    seasonKey: "capitulo-3",
  },
];

export default function ItinerariesListing({
  id = "itinerarios",
  className = "",
  items = CHAPTERS,
  sectionEyebrow = "Formación paso a paso",
  sectionTitle = "Tu camino de iniciación, paso a paso",
  sectionSubtitle = "Tres encuentros en vivo para **aprender, experimentar y realizar** tus propias lecturas de Registros Akáshicos.",
  outroHeading = "Tres encuentros para comprender, experimentar y practicar.",
  outroText = "Un recorrido guiado para **no quedarte solo en la teoría**: aprenderás el método y comenzarás a abrir tus propios Registros Akáshicos.",
}: {
  id?: string;
  className?: string;
  items?: ChapterItem[];
  sectionEyebrow?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  sectionDescription?: string;
  outroHeading?: string;
  outroText?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby="itinerarios-heading"
      className={`relative w-full bg-surface-secondary pt-20 lg:pt-28 pb-20 lg:pb-28 overflow-x-clip ${className}`}
    >
      {/* ENCABEZADO CENTRADO EDITORIAL */}
      <div className="relative z-10 mx-auto mb-12 lg:mb-16 max-w-4xl px-4 sm:px-6 text-center">
        {sectionEyebrow && (
          <span className="type-label text-gold-700 block mb-3">
            {sectionEyebrow}
          </span>
        )}

        <h2
          id="itinerarios-heading"
          className="type-h2 text-plum-950 mb-4"
        >
          {sectionTitle}
        </h2>

        {sectionSubtitle && (
          <p className="type-lead text-plum-600 max-w-[54ch] mx-auto">
            <RichText
              text={sectionSubtitle}
              strongClassName="font-semibold text-plum-950"
            />
          </p>
        )}
      </div>

      {/* CONTENEDOR CINEMÁTICO FULL WIDTH (Flujo flex seguro en mobile, sticky 100dvh en desktop) */}
      <div className="relative z-10 w-full px-0">
        <ItinerariesKinematicWrapper>
          <div className="relative w-full flex flex-col gap-6 lg:gap-0 px-4 sm:px-6 lg:px-0">
            {items.map((item, index) => (
              <article
                key={item.id}
                data-itinerary-card
                data-season-key={item.seasonKey}
                className="relative w-full lg:min-h-[100dvh] lg:sticky lg:top-0"
                style={{ zIndex: index + 1 }}
              >
                <div className="group relative w-full lg:min-h-[100dvh] overflow-hidden rounded-3xl lg:rounded-none bg-plum-950 border border-gold-500/25 lg:border-x-0 shadow-2xl flex flex-col">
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
                    className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/88 via-55% to-plum-950/55 pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Capa de textos sincronizada con GSAP — flujo flex real (cero superposición en mobile) */}
                  <div
                    data-card-layer
                    className="relative z-10 flex-1 flex flex-col justify-between gap-8 p-6 sm:p-10 lg:px-16 lg:py-12 xl:px-20 max-w-7xl mx-auto w-full"
                  >
                    {/* BLOQUE SUPERIOR: Capítulo, Fecha y Títulos */}
                    <div className="max-w-3xl">
                      <div className="inline-flex flex-wrap items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full bg-plum-950/85 border border-gold-400/45 text-gold-300 type-label tracking-[0.14em] mb-4 shadow-lg backdrop-blur-md">
                        <BookOpen className="w-3.5 h-3.5 text-gold-400 shrink-0" aria-hidden="true" />
                        <span>{item.chapter} · {item.date}</span>
                      </div>

                      <h3 className="type-h3-stage lg:text-4xl text-white drop-shadow-xl">
                        {item.title}
                      </h3>

                      {item.subtitle && (
                        <p className="font-display italic text-lg sm:text-xl text-gold-200 font-normal mt-2 drop-shadow-md">
                          {item.subtitle}
                        </p>
                      )}
                    </div>

                    {/* BLOQUE INFERIOR: 2 Columnas limpias */}
                    <div
                      data-card-content
                      className="w-full lg:pr-12"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
                        {/* Columna Izquierda: Descripción, "Te llevas" y CTA */}
                        <div className="lg:col-span-6 flex flex-col justify-end text-left max-w-[52ch]">
                          <p className="type-body text-white/95 mb-4 drop-shadow-md">
                            <RichText
                              text={item.description}
                              strongClassName="font-semibold text-gold-200"
                            />
                          </p>

                          <div className="p-4 rounded-2xl bg-plum-950/85 border-l-2 border-gold-400 type-body text-white/95 backdrop-blur-md mb-5 shadow-xl">
                            <span className="type-label text-gold-400 block mb-1">
                              Te llevas
                            </span>
                            <p className="text-white/90">
                              <RichText
                                text={item.takeaway}
                                strongClassName="font-semibold text-white"
                              />
                            </p>
                          </div>

                          <div>
                            <Link href="#inscripcion" className="inline-block w-full sm:w-auto">
                              <Button
                                variant="glass"
                                size="default"
                                className="group/cta w-full sm:w-auto px-7 py-3.5 h-auto text-xs font-bold tracking-[0.14em] uppercase bg-gold-500 hover:bg-gold-400 text-plum-950 border border-gold-400/60 transition-all duration-300 shadow-2xl gap-2 cursor-pointer rounded-full justify-center"
                              >
                                <span>Quiero formar parte</span>
                                <ArrowRight
                                  className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover/cta:translate-x-1 text-plum-950 shrink-0"
                                  aria-hidden="true"
                                />
                              </Button>
                            </Link>
                          </div>
                        </div>

                        {/* Columna Derecha: Panel "Vamos a trabajar en:" */}
                        <div className="lg:col-span-6 bg-plum-950/85 backdrop-blur-md border border-gold-400/35 p-5 sm:p-6 rounded-3xl shadow-2xl max-w-xl">
                          <span className="type-label text-gold-300 block mb-3">
                            Qué trabajarás en este encuentro
                          </span>
                          <ul className="space-y-2.5 type-body text-white/95">
                            {item.topics.map((topic) => (
                              <li key={topic} className="flex items-start gap-2.5">
                                <Check className="w-4 h-4 text-gold-400 shrink-0 mt-1" aria-hidden="true" />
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
            ))}
          </div>
        </ItinerariesKinematicWrapper>

        {/* CIERRE Y TRANSICIÓN EDITORIAL DE LA SECCIÓN */}
        <div className="relative z-10 mt-16 lg:mt-24 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="p-7 sm:p-11 bg-surface-page border border-gold-400/35 rounded-3xl shadow-lg shadow-plum-950/[0.05]">
            <span className="type-label text-gold-700 block mb-3">
              Tres encuentros en vivo
            </span>

            <h3 className="type-h3-stage text-plum-950 mb-3">
              {outroHeading}
            </h3>

            <p className="type-lead text-plum-600 max-w-[52ch] mx-auto mb-7">
              <RichText
                text={outroText}
                strongClassName="font-semibold text-plum-950"
              />
            </p>

            <Link href="#inscripcion" className="inline-block w-full sm:w-auto">
              <Button
                variant="glass"
                size="default"
                className="group/cta w-full sm:w-auto px-6 sm:px-9 py-4 h-auto text-xs font-bold tracking-[0.14em] uppercase bg-gold-500 hover:bg-gold-400 text-plum-950 border border-gold-400/60 transition-all duration-300 shadow-lg gap-2.5 cursor-pointer rounded-full justify-center"
              >
                <span>Inscribirme a la iniciación</span>
                <ArrowRight
                  className="w-4 h-4 transform transition-transform duration-300 group-hover/cta:translate-x-1 text-plum-950 shrink-0"
                  aria-hidden="true"
                />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
