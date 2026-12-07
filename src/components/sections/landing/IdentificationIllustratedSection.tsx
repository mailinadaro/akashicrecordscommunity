import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/atoms/button";
import RichText from "@/components/ui/atoms/RichText";
import { IdentificationKinematicWrapper } from "@/components/animations/IdentificationKinematicWrapper";

/* =========================================================================
   DATOS DECLARATIVOS (ESPAÑOL NEUTRO PARA MÉXICO · PRIMERA PERSONA)
   ========================================================================= */

interface MotiveCard {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  firstPersonQuote: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  rotationClass: string;
}

const COLLAGE_MOTIVES: MotiveCard[] = [
  {
    id: "motive-1",
    numeral: "01",
    title: "Te interesa el mundo espiritual",
    subtitle: "Pero aún no sabes cómo acceder a tus Registros.",
    firstPersonQuote:
      "«Escuché hablar de los Registros Akáshicos y siento el llamado de **conectar con mi alma**, pero todavía no sé cómo abrirlos ni por dónde empezar.»",
    imageSrc: "/grabados antiguos/vector astrolabio.png",
    imageAlt: "Grabado antiguo de un astrolabio astronómico",
    imageWidth: 120,
    imageHeight: 120,
    rotationClass: "rotate-[-1deg] hover:rotate-0",
  },
  {
    id: "motive-2",
    numeral: "02",
    title: "Quieres hacer tus propias lecturas",
    subtitle: "Y aprender a conectar por ti misma.",
    firstPersonQuote:
      "«Recibí lecturas de otras personas y ahora quiero **aprender el método** para recibir respuestas directamente desde mi propia alma.»",
    imageSrc: "/grabados antiguos/vector mano y pluma.png",
    imageAlt: "Grabado antiguo de mano escribiendo con pluma",
    imageWidth: 130,
    imageHeight: 130,
    rotationClass: "rotate-[1.5deg] hover:rotate-0",
  },
  {
    id: "motive-3",
    numeral: "03",
    title: "Te cuesta confiar en lo que percibes",
    subtitle: "Aunque ya hayas intentado aprender antes.",
    firstPersonQuote:
      "«Al practicar aparecen dudas: **¿esto es real o es mi mente?** Necesito reconocer y confiar en mi propia forma de recibir información.»",
    imageSrc: "/grabados antiguos/vela.png",
    imageAlt: "Grabado antiguo de una vela encendida",
    imageWidth: 64,
    imageHeight: 124,
    rotationClass: "rotate-[-1.5deg] hover:rotate-0",
  },
  {
    id: "motive-4",
    numeral: "04",
    title: "Necesitas una guía para comenzar",
    subtitle: "Un método claro y un proceso ordenado.",
    firstPersonQuote:
      "«No quiero quedarme solo en teoría: necesito **acompañamiento paso a paso** con explicaciones claras y ejercicios prácticos.»",
    imageSrc: "/grabados antiguos/vector biblioteca.png",
    imageAlt: "Grabado antiguo de biblioteca y libros clásicos",
    imageWidth: 120,
    imageHeight: 120,
    rotationClass: "rotate-[1deg] hover:rotate-0",
  },
  {
    id: "motive-5",
    numeral: "05",
    title: "Quieres profundizar tu conexión",
    subtitle: "Desde un lugar consciente y cotidiano.",
    firstPersonQuote:
      "«Quiero incorporar una herramienta viva para **explorar mis preguntas** y sostener una práctica espiritual propia cada día.»",
    imageSrc: "/grabados antiguos/libro.png",
    imageAlt: "Grabado antiguo del libro de la vida y conexión profunda",
    imageWidth: 100,
    imageHeight: 124,
    rotationClass: "rotate-[-0.5deg] hover:rotate-0",
  },
];

/* =========================================================================
   COMPONENTE PRINCIPAL (RSC: SERVER COMPONENT PURO CON WRAPPER CINEMÁTICO)
   ========================================================================= */

export default function IdentificationIllustratedSection({
  id = "identificacion",
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <IdentificationKinematicWrapper>
      <section
        id={id}
        data-identification-section
        aria-labelledby="identification-heading"
        className={`relative w-full bg-surface-tertiary py-16 sm:py-20 lg:py-24 overflow-x-clip border-b border-border-default ${className}`}
      >
        {/* Textura de papel sutil */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-25 mix-blend-multiply">
          <Image
            src="/texturas/2.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={false}
          />
        </div>

        <div className="relative z-10 w-full">
          {/* ENCABEZADO EDITORIAL CON AIRE */}
          <div
            data-identification-header
            className="mx-auto max-w-4xl text-center px-4 sm:px-6 mb-10 sm:mb-12"
          >
            <h2
              id="identification-heading"
              className="type-h2 text-plum-950 mb-4"
            >
              ¿Sientes que hay algo más que quieres explorar en tu camino espiritual?
            </h2>

            <p className="type-lead text-plum-600 max-w-[56ch] mx-auto">
              <RichText
                text="Quizás ya meditas o exploraste distintas terapias, pero hay una **conexión directa con tu alma** que todavía no terminas de incorporar."
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>

          {/* VIEWPORT DEL TREN EDITORIAL HORIZONTAL (GSAP PINNED SCRUB) */}
          <div
            data-identification-viewport
            className="w-full overflow-x-auto overscroll-x-contain lg:overflow-hidden scrollbar-none py-4"
          >
            <div
              data-identification-track
              className="flex items-stretch gap-5 sm:gap-7 lg:gap-8 pl-4 sm:pl-8 lg:pl-16 pr-6 lg:pr-24 w-max"
            >
              {COLLAGE_MOTIVES.map((motive) => (
                <article
                  key={motive.id}
                  data-identification-card
                  className={`w-[84vw] max-w-[340px] sm:w-[48vw] sm:max-w-[420px] lg:w-[32vw] lg:max-w-[440px] min-h-[370px] sm:min-h-[410px] lg:h-[58vh] lg:min-h-[420px] shrink-0 relative bg-surface-page border border-border-default p-6 sm:p-8 rounded-3xl shadow-lg shadow-plum-950/[0.05] transition-all duration-300 ${motive.rotationClass} flex flex-col justify-between`}
                >
                  {/* Cabecera de la Lámina */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span className="font-display italic text-3xl sm:text-4xl text-gold-700 block font-light leading-none mb-2">
                        {motive.numeral}
                      </span>
                      <h3 className="type-h3 text-plum-950">
                        {motive.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-plum-600 font-medium mt-1.5">
                        {motive.subtitle}
                      </p>
                    </div>

                    {/* Grabado con parallax dinámico */}
                    <div
                      data-parallax-engraving
                      className="relative shrink-0 -mt-1 -mr-1 opacity-90 transition-transform"
                    >
                      <Image
                        src={motive.imageSrc}
                        alt={motive.imageAlt}
                        width={motive.imageWidth}
                        height={motive.imageHeight}
                        className="object-contain max-w-[84px] sm:max-w-[110px] h-auto"
                      />
                    </div>
                  </div>

                  {/* Cita en primera persona */}
                  <div className="relative z-10 mt-6 pt-5 border-t border-border-default/80">
                    <blockquote className="type-body italic text-plum-950/85 max-w-[40ch]">
                      <RichText
                        text={motive.firstPersonQuote}
                        strongClassName="font-semibold text-plum-950 not-italic"
                      />
                    </blockquote>
                  </div>
                </article>
              ))}

              {/* LÁMINA TERMINAL: SELLO DE CIERRE EDITORIAL */}
              <article
                data-identification-seal
                className="w-[84vw] max-w-[340px] sm:w-[48vw] sm:max-w-[420px] lg:w-[32vw] lg:max-w-[440px] min-h-[370px] sm:min-h-[410px] lg:h-[58vh] lg:min-h-[420px] shrink-0 relative bg-surface-secondary border-2 border-gold-400/60 p-7 sm:p-9 rounded-3xl shadow-xl shadow-plum-950/[0.08] flex flex-col justify-between text-center"
              >
                <div className="relative z-10 my-auto space-y-4">
                  <span className="type-label text-gold-700 block">
                    Resonancia
                  </span>

                  <h3 className="type-h3 text-plum-950">
                    Si te reconoces en alguna de estas situaciones, esta iniciación es para ti.
                  </h3>

                  <p className="type-body text-plum-600 max-w-[34ch] mx-auto">
                    <RichText
                      text="**No necesitas experiencia previa ni saber canalizar.** Solo disposición para aprender y practicar."
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>

                  <div className="pt-2">
                    <Link href="#itinerarios" className="inline-block">
                      <Button
                        variant="primary"
                        size="default"
                        className="rounded-full bg-plum-950 hover:bg-plum-950/90 text-white px-7 py-3 shadow-md shadow-plum-950/20 font-semibold uppercase tracking-[0.14em] flex items-center gap-2 group transition-all text-xs"
                      >
                        <span>Conoce el camino</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-border-default type-label text-gold-700">
                  Tres semanas · Tres encuentros
                </div>
              </article>
            </div>
          </div>

          <p className="lg:hidden px-4 sm:px-6 mt-2 type-label text-plum-600/80 text-center">
            Desliza hacia el costado · 05 situaciones
          </p>
        </div>
      </section>
    </IdentificationKinematicWrapper>
  );
}
