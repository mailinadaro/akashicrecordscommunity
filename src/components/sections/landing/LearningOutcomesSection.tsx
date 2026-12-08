import React from "react";
import Image from "next/image";
import RichText from "@/components/ui/atoms/RichText";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";

/* =========================================================================
   SECCIÓN 3B — 6 CAPACIDADES EN LÁMINAS DE PAPEL ARTESANAL Y GRABADOS (RSC)
   ========================================================================= */

interface LearningOutcomeItem {
  readonly numeral: string;
  readonly title: string;
  readonly description: string;
  readonly engravingSrc: string;
  readonly engravingAlt: string;
  readonly rotationClass: string;
}

const LEARNING_OUTCOMES: readonly LearningOutcomeItem[] = [
  {
    numeral: "01",
    title: "Comprender los fundamentos",
    description:
      "Conocer qué son los Registros Akáshicos, los **fundamentos de este campo de información** y los principios que orientan una lectura.",
    engravingSrc: "/grabados antiguos/iconos de escuela (3).png",
    engravingAlt: "Grabado antiguo de pergamino manuscrito",
    rotationClass: "lg:rotate-[-0.8deg] lg:hover:rotate-0",
  },
  {
    numeral: "02",
    title: "Abrir y cerrar los Registros",
    description:
      "Conocer y practicar la **oración sagrada de apertura y cierre**, siguiendo un procedimiento claro para realizar tus lecturas personales.",
    engravingSrc: "/grabados antiguos/iconos de escuela (2).png",
    engravingAlt: "Grabado antiguo de una llave clásica",
    rotationClass: "lg:rotate-[0.6deg] lg:hover:rotate-0",
  },
  {
    numeral: "03",
    title: "Reconocer cómo recibes información",
    description:
      "Explorar cómo se manifiesta tu percepción, identificar tus formas de recibir mensajes y **distinguir la experiencia intuitiva** de tus propios pensamientos y expectativas.",
    engravingSrc: "/grabados antiguos/iconos de escuela (7).png",
    engravingAlt: "Grabado antiguo de cartas manuscritas",
    rotationClass: "lg:rotate-[-0.5deg] lg:hover:rotate-0",
  },
  {
    numeral: "04",
    title: "Conectar con Maestros y Guías",
    description:
      "Iniciar una experiencia de conexión y aprender a sostener ese espacio desde **la presencia, la intención y el respeto** por tu propio proceso.",
    engravingSrc: "/grabados antiguos/iconos de escuela (4).png",
    engravingAlt: "Grabado antiguo de dos manos acercándose en conexión",
    rotationClass: "lg:rotate-[0.8deg] lg:hover:rotate-0",
  },
  {
    numeral: "05",
    title: "Formular preguntas claras",
    description:
      "Aprender a construir preguntas precisas que orienten tus lecturas y te permitan **escuchar la información que emerge** con mayor nitidez.",
    engravingSrc: "/grabados antiguos/vector astrolabio.png",
    engravingAlt: "Grabado antiguo de un astrolabio de orientación",
    rotationClass: "lg:rotate-[-0.6deg] lg:hover:rotate-0",
  },
  {
    numeral: "06",
    title: "Realizar tus primeras lecturas personales",
    description:
      "Registrar los mensajes que recibes durante una lectura y explorar cómo **integrarlos en tus decisiones, tus procesos personales** y tu vida cotidiana.",
    engravingSrc: "/grabados antiguos/vector mano y pluma.png",
    engravingAlt: "Grabado antiguo de una mano escribiendo con pluma",
    rotationClass: "lg:rotate-[0.5deg] lg:hover:rotate-0",
  },
];

export interface LearningOutcomesSectionProps {
  readonly id?: string;
  readonly className?: string;
}

export default function LearningOutcomesSection({
  id = "capacidades",
  className = "",
}: LearningOutcomesSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="learning-outcomes-heading"
      className={`relative w-full bg-surface-secondary text-text-primary py-20 sm:py-24 lg:py-28 border-b border-border-default overflow-x-clip ${className}`}
    >
      {/* Textura artesanal de papel de fondo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-35 mix-blend-multiply"
      >
        <Image
          src="/texturas/3.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority={false}
        />
      </div>

      {/* Marca de agua editorial sutil con grabado */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-10 -right-16 w-72 h-72 z-0 pointer-events-none opacity-[0.09] mix-blend-multiply"
      >
        <Image
          src="/grabados antiguos/vector flores.png"
          alt=""
          width={288}
          height={288}
          className="object-contain"
        />
      </div>

      <MembershipRevealWrapper className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-12">
          {/* 1. Encabezado editorial centrado */}
          <div
            data-membership-reveal
            className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
          >
            <span className="type-label text-gold-700 block mb-3">
              Lo que incorporarás en tres semanas
            </span>
            <h2
              id="learning-outcomes-heading"
              className="type-h2 text-plum-950"
            >
              Al finalizar esta experiencia podrás:
            </h2>
          </div>

          {/* 2. Grilla editorial 3x2 de láminas de papel con grabados antiguos */}
          <div
            data-membership-stagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
          >
            {LEARNING_OUTCOMES.map((item) => (
              <article
                key={item.numeral}
                data-membership-item
                className={`group relative bg-surface-page border border-gold-400/45 rounded-xs p-6 sm:p-7 shadow-[0_14px_34px_-18px_rgba(45,27,54,0.22)] transition-all duration-300 hover:shadow-[0_20px_42px_-18px_rgba(45,27,54,0.3)] hover:border-gold-500/70 flex flex-col justify-between overflow-hidden ${item.rotationClass}`}
              >
                {/* Textura interior limpia de papel pergamino */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 pointer-events-none opacity-35 mix-blend-multiply"
                >
                  <Image
                    src="/texturas/2.png"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Filete editorial interior sutil tipo lámina impresa */}
                <div
                  aria-hidden="true"
                  className="absolute inset-2 z-0 pointer-events-none border border-gold-400/20"
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Cabecera: Numeral editorial + Grabado antiguo */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col">
                      <span className="font-display italic text-4xl sm:text-[2.6rem] text-gold-700 font-light leading-none">
                        {item.numeral}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-2.5 block w-7 h-px bg-gold-500/70"
                      />
                    </div>

                    <div className="relative w-24 h-20 sm:w-28 sm:h-24 shrink-0 -mt-1 -mr-1 mix-blend-multiply transition-transform duration-500 group-hover:scale-105">
                      <Image
                        src={item.engravingSrc}
                        alt={item.engravingAlt}
                        fill
                        sizes="112px"
                        className="object-contain object-right-top"
                      />
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="pt-4 border-t border-border-default/80 flex flex-col gap-2.5 flex-1">
                    <h3 className="type-h3 text-plum-950">
                      {item.title}
                    </h3>

                    <p className="type-body text-plum-600 max-w-[40ch]">
                      <RichText
                        text={item.description}
                        strongClassName="font-semibold text-plum-950"
                      />
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
