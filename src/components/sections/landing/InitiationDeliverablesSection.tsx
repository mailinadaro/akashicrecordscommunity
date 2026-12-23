import React from "react";
import Image from "next/image";
import CircleTourScrollWrapper from "@/components/animations/CircleTourScrollWrapper";
import InitiationDeliverablesMobileTabs, {
  type DeliverableMobileItem,
} from "@/components/sections/landing/InitiationDeliverablesMobileTabs";
import RichText from "@/components/ui/atoms/RichText";

/* =========================================================================
   DATOS DECLARATIVOS (ESPAÑOL NEUTRO · 8 ENTREGABLES DE LA INICIACIÓN)
   Nota para diseño: los 8 mockups de referencia viven en
   public/iniciacion/entregables/01..08.jpg para reemplazarlos 1 a 1 sin
   modificar código.
   ========================================================================= */

const DELIVERABLES: readonly DeliverableMobileItem[] = [
  {
    id: "entregable-01",
    tabLabel: "Manual",
    formatLabel: "Manual PDF · 22 páginas",
    title: "El ABC Akáshico",
    subtitle: "Tu manual de estudio y consulta",
    description:
      "Un manual en PDF con los fundamentos, indicaciones y pasos esenciales para consultar cada vez que necesites recordar el procedimiento o aclarar dudas.",
    imageSrc: "/iniciacion/entregables/abcakashico.png",
    imageAlt: "Manual El ABC Akáshico de Akashic Records Community",
    displayMode: "cutout",
  },
  {
    id: "entregable-02",
    tabLabel: "Bitácora",
    formatLabel: "Cuaderno imprimible",
    title: "Bitácora de Integración de 21 días",
    subtitle: "Un espacio para registrar tu experiencia",
    description:
      "Una bitácora imprimible para escribir tus percepciones, registrar lecturas y observar cómo evoluciona tu conexión durante todo el proceso.",
    imageSrc: "/iniciacion/entregables/02-bitacora-21-dias.jpg",
    imageAlt: "Bitácora de Integración de 21 días abierta sobre lino natural",
  },
  {
    id: "entregable-03",
    tabLabel: "Audios",
    formatLabel: "Prácticas guiadas",
    title: "Biblioteca de audios de conexión y sintonización",
    subtitle: "Prácticas guiadas para acompañar tu camino",
    description:
      "Colección de audios con meditaciones, ejercicios de sintonización, conexión con tus Maestros y Guías y preparación energética para cada práctica.",
    imageSrc: "/iniciacion/entregables/03-biblioteca-audios.jpg",
    imageAlt: "Auriculares y dispositivo de audio sobre lino natural para meditaciones guiadas",
  },
  {
    id: "entregable-04",
    tabLabel: "Altar",
    formatLabel: "Guía práctica",
    title: "Guía para crear tu altar",
    subtitle: "Tu espacio sagrado de conexión",
    description:
      "Indicaciones simples para armar un espacio propio que acompañe tus prácticas con calma, presencia e intención cada vez que abras tus Registros.",
    imageSrc: "/iniciacion/entregables/04-guia-altar.jpg",
    imageAlt: "Altar personal minimalista iluminado con vela, cuarzo y botánica seca",
  },
  {
    id: "entregable-05",
    tabLabel: "Mapa",
    formatLabel: "Herramienta visual",
    title: "Mapa de Práctica Espiritual",
    subtitle: "Una guía para continuar después de la iniciación",
    description:
      "Una herramienta visual para organizar lo aprendido, sostener tus hábitos y darle continuidad a tu exploración espiritual una vez terminadas las tres semanas.",
    imageSrc: "/iniciacion/entregables/05-mapa-practica.jpg",
    imageAlt: "Mapa visual de práctica espiritual impreso sobre papel de algodón",
  },
  {
    id: "entregable-06",
    tabLabel: "Grabaciones",
    formatLabel: "Acceso por 3 meses",
    title: "Grabaciones de los tres encuentros",
    subtitle: "Vuelve a cada enseñanza cuando lo necesites",
    description:
      "Acceso a las grabaciones completas de las tres jornadas durante 3 meses para repasar explicaciones y profundizar en las prácticas a tu propio ritmo.",
    imageSrc: "/iniciacion/entregables/06-grabaciones-encuentros.jpg",
    imageAlt: "Laptop en escritorio cálido reproduciendo las grabaciones de los encuentros",
  },
  {
    id: "entregable-07",
    tabLabel: "Masterclass",
    formatLabel: "Clase complementaria",
    title: "Masterclass: El Despertar de la Conciencia en la Era de Acuario",
    subtitle: "Una mirada para ampliar tu comprensión",
    description:
      "Una clase complementaria para explorar el contexto actual de transformación de conciencia y ampliar tu mirada sobre el camino espiritual.",
    imageSrc: "/iniciacion/entregables/masterclass.png",
    imageAlt: "Masterclass El Despertar de la Conciencia en la Era de Acuario con Tamara Ciriza",
    displayMode: "cutout",
  },
  {
    id: "entregable-08",
    tabLabel: "Circle",
    formatLabel: "Comunidad privada",
    title: "Espacio privado en Circle",
    subtitle: "Un lugar para acompañar tu proceso",
    description:
      "Acceso a un espacio privado con todos los materiales organizados para transitar el recorrido junto al resto de participantes.",
    imageSrc: "/mockups/CircleCourses.jpg",
    imageAlt: "Vista real del espacio privado de Iniciación Akáshica en la app de Circle",
    displayMode: "phone",
  },
];

/* =========================================================================
   COMPONENTE PRINCIPAL (RSC · STICKY 100dvh EN 2 COLUMNAS · ESTÉTICA CIRCLE)
   ========================================================================= */

export default function InitiationDeliverablesSection({
  id = "entregables",
  className = "",
}: {
  readonly id?: string;
  readonly className?: string;
}) {
  const totalLabel = String(DELIVERABLES.length).padStart(2, "0");

  return (
    <section
      id={id}
      aria-labelledby="deliverables-heading"
      className={`relative w-full bg-surface-lavender text-text-primary border-b border-border-default overflow-x-clip ${className}`}
    >
      <CircleTourScrollWrapper>
        {/* Grabado sutil de la ballena de Akashic en el espacio superior */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-6 right-4 sm:top-10 sm:right-8 lg:top-12 lg:left-6 lg:right-auto w-36 sm:w-48 lg:w-56 opacity-[0.30] contrast-125 brightness-90 z-0"
        >
          <Image
            src="/grabados antiguos/grabadoballena1.png"
            alt=""
            width={420}
            height={420}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Pista de scroll en desktop para recorrer los 8 entregables con escenario fijo en 100dvh */}
        <div data-circle-runway className="relative z-10 w-full lg:h-[360vh]">
          <div
            data-circle-viewport
            className="lg:sticky lg:top-0 lg:h-[100dvh] lg:flex lg:items-center py-16 sm:py-20 lg:py-0"
          >
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Columna Izquierda: Encabezado fijo + Entregable activo */}
                <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
                  <div className="mb-7 lg:mb-8">
                    <h2
                      id="deliverables-heading"
                      className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[clamp(1.95rem,2.75vw,2.65rem)] leading-[1.14] tracking-[-0.02em] pb-1 text-plum-950 mb-3"
                    >
                      Todo lo que necesitas para comenzar tu camino
                    </h2>
                    <p className="type-lead text-plum-600 max-w-[50ch]">
                      <RichText
                        text="Durante estas tres semanas contarás con materiales, prácticas y recursos diseñados para acompañarte desde tus primeros pasos hasta tus primeras lecturas."
                        strongClassName="font-semibold text-plum-950"
                      />
                    </p>
                  </div>

                  {/* Mobile / Tablet (< 1024px): Pestañas táctiles 01..08 */}
                  <InitiationDeliverablesMobileTabs items={DELIVERABLES} />

                  {/* Desktop (>= 1024px): Slot exclusivo del entregable activo controlado por GSAP */}
                  <div className="hidden lg:grid lg:grid-cols-1 lg:grid-rows-1">
                    {DELIVERABLES.map((item, index) => {
                      const numeral = String(index + 1).padStart(2, "0");

                      return (
                        <article
                          key={item.id}
                          data-circle-step={index}
                          className={`relative pl-6 col-start-1 row-start-1 will-change-transform ${
                            index === 0
                              ? "opacity-100"
                              : "opacity-0 invisible pointer-events-none"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="block absolute left-0 top-1 bottom-1 w-[2.5px] rounded-full bg-surface-action-gold"
                          />

                          <div>
          

                            <h3 className="font-display italic font-normal text-2xl lg:text-[1.95rem] lg:leading-[1.16] text-plum-950 mb-1.5">
                              {item.title}
                            </h3>

                            <p className="font-sans text-sm font-semibold text-gold-700 mb-2.5">
                              {item.subtitle}
                            </p>

                            <p className="type-body text-plum-600 max-w-[46ch]">
                              <RichText
                                text={item.description}
                                strongClassName="font-semibold text-plum-950"
                              />
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Cierre editorial fijo */}
                  <p className="mt-6 lg:mt-8 pt-5 border-t border-border-default/80 font-body text-xs sm:text-[13px] text-plum-600 font-light leading-relaxed max-w-[48ch]">
                    <RichText
                      text="No se trata solo de aprender a abrir tus Registros, sino de contar con herramientas para practicar, integrar y sostener tu propia experiencia a tu ritmo."
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>
                </div>

                {/* Columna Derecha (desktop >= 1024px): Marco de Mockup Editorial 4:5 sticky */}
                <div className="hidden lg:flex lg:col-span-6 items-center justify-center relative">
                  <div
                    className="absolute w-[360px] h-[360px] rounded-full bg-gold-700/10 blur-3xl pointer-events-none"
                    aria-hidden="true"
                  />

                  <div
                    data-circle-phone
                    className="relative h-[min(74dvh,580px)] aspect-[3/4] rounded-[2rem] overflow-hidden border border-plum-950/15 bg-surface-tertiary shadow-[0_32px_70px_-20px_rgba(51,30,69,0.28)]"
                  >
                    {DELIVERABLES.map((item, index) => (
                      <div
                        key={item.id}
                        data-circle-screen={index}
                        className={`absolute inset-0 will-change-transform ${
                          item.displayMode === "cutout"
                            ? "bg-gradient-to-br from-surface-page via-surface-secondary to-surface-tertiary p-7 flex items-center justify-center"
                            : item.displayMode === "phone"
                              ? "bg-gradient-to-br from-surface-page via-surface-lavender to-surface-secondary p-6 flex items-center justify-center"
                              : ""
                        }`}
                        style={{ opacity: index === 0 ? 1 : 0 }}
                      >
                        {item.displayMode === "phone" ? (
                          <div className="relative h-full aspect-[9/19] rounded-[2.1rem] overflow-hidden border-[6px] border-plum-950 bg-plum-950 shadow-[0_24px_50px_-16px_rgba(51,30,69,0.36)]">
                            <Image
                              src={item.imageSrc}
                              alt={item.imageAlt}
                              fill
                              sizes="260px"
                              loading="eager"
                              className="object-cover object-top"
                            />
                          </div>
                        ) : item.displayMode === "cutout" ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={item.imageSrc}
                              alt={item.imageAlt}
                              fill
                              sizes="420px"
                              loading="eager"
                              className="object-contain object-center drop-shadow-[0_24px_34px_rgba(51,30,69,0.22)]"
                            />
                          </div>
                        ) : (
                          <Image
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            fill
                            sizes="460px"
                            loading="eager"
                            className="object-cover object-center"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CircleTourScrollWrapper>
    </section>
  );
}
