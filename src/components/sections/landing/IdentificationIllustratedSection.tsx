import React from "react";
import Image from "next/image";
import RichText from "@/components/ui/atoms/RichText";
import { IdentificationKinematicWrapper } from "@/components/animations/IdentificationKinematicWrapper";

/* =========================================================================
   DATOS DECLARATIVOS (ESPAÑOL NEUTRO · FOTOGRAFÍA REAL DE LA COMUNIDAD)
   ========================================================================= */

interface MotiveCard {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly firstPersonQuote: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imagePosition: string;
}

const PHOTO_MOTIVES: readonly MotiveCard[] = [
  {
    id: "motive-1",
    title: "Te interesa el mundo espiritual",
    subtitle: "Pero aún no sabes cómo acceder a tus Registros.",
    firstPersonQuote:
      "«Escuché hablar de los Registros Akáshicos y siento el llamado de **conectar con mi alma**, pero todavía no sé cómo abrirlos ni por dónde empezar.»",
    imageSrc: "/iniciacion/identificacion/01-mundo-espiritual.jpg",
    imageAlt:
      "Mujer de perfil en un jardín iluminada por luz dorada de atardecer en actitud serena",
    imagePosition: "42% 24%",
  },
  {
    id: "motive-2",
    title: "Quieres hacer tus propias lecturas",
    subtitle: "Y aprender a conectar por ti.",
    firstPersonQuote:
      "«Recibí lecturas de otras personas y ahora quiero **aprender el método** para recibir respuestas directamente desde mi propia alma.»",
    imageSrc: "/iniciacion/identificacion/02-propias-lecturas.jpg",
    imageAlt:
      "Manos recorriendo un libro abierto y cuadernos sobre madera durante una práctica de lectura",
    imagePosition: "50% 48%",
  },
  {
    id: "motive-3",
    title: "Te cuesta confiar en lo que percibes",
    subtitle: "Aunque ya hayas intentado aprender antes.",
    firstPersonQuote:
      "«Al practicar aparecen dudas: **¿esto es real o es mi mente?** Necesito reconocer y confiar en mi propia forma de recibir información.»",
    imageSrc: "/iniciacion/identificacion/03-confiar-percepcion.jpg",
    imageAlt:
      "Participante sentada de perfil meditando en calma frente a amplios ventanales iluminados",
    imagePosition: "48% 36%",
  },
  {
    id: "motive-4",
    title: "Necesitas una guía para comenzar",
    subtitle: "Un método claro y un proceso ordenado.",
    firstPersonQuote:
      "«No quiero quedarme solo en teoría: necesito **acompañamiento paso a paso** con explicaciones claras y ejercicios prácticos.»",
    imageSrc: "/iniciacion/identificacion/04-guia-paso-a-paso.jpg",
    imageAlt:
      "Tamara Ciriza sentada sobre cojines acompañando a una participante con tarjetas y apuntes",
    imagePosition: "42% 32%",
  },
  {
    id: "motive-5",
    title: "Quieres profundizar tu conexión",
    subtitle: "Desde un lugar consciente y cotidiano.",
    firstPersonQuote:
      "«Quiero incorporar una herramienta viva para **explorar mis preguntas** y sostener una práctica espiritual propia cada día.»",
    imageSrc: "/iniciacion/identificacion/05-profundizar-conexion.jpg",
    imageAlt:
      "Participante escribiendo con concentración en su cuaderno sobre un almohadón en calma",
    imagePosition: "52% 45%",
  },
];

/* =========================================================================
   COMPONENTE PRINCIPAL (RSC · 100dvh EXACTOS CON SCROLL HORIZONTAL PINNED)
   ========================================================================= */

export default function IdentificationIllustratedSection({
  id = "identificacion",
  className = "",
}: {
  readonly id?: string;
  readonly className?: string;
}) {
  return (
    <IdentificationKinematicWrapper>
      <section
        id={id}
        data-identification-section
        aria-labelledby="identification-heading"
        className={`relative w-full bg-surface-tertiary py-16 sm:py-20 lg:py-0 lg:h-[100dvh] lg:flex lg:flex-col lg:justify-center overflow-x-clip border-b border-border-default ${className}`}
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

        <div className="relative z-10 w-full flex flex-col justify-center">
          {/* ENCABEZADO EDITORIAL COMPACTO (proporcionado para que las cards entren 100% en 100dvh) */}
          <div
            data-identification-header
            className="mx-auto max-w-4xl text-center px-4 sm:px-6 mb-8 sm:mb-10 lg:mb-[min(4dvh,36px)]"
          >
            <h2
              id="identification-heading"
              className="font-display italic text-3xl sm:text-4xl lg:text-[clamp(2rem,3.4vw,2.85rem)] text-plum-950 font-normal leading-[1.14] pb-0.5 mb-2.5 lg:mb-3"
            >
              ¿Sientes que hay algo más que quieres explorar en tu camino espiritual?
            </h2>

            <p className="font-body text-sm sm:text-base text-plum-600 font-light leading-relaxed max-w-[56ch] mx-auto">
              <RichText
                text="Quizás ya meditas o exploraste distintas terapias, pero hay una **conexión directa con tu alma** que todavía no terminas de incorporar."
                strongClassName="font-semibold text-plum-950"
              />
            </p>
          </div>

          {/* VIEWPORT DEL TREN EDITORIAL HORIZONTAL (GSAP PINNED SCRUB EN DESKTOP) */}
          <div
            data-identification-viewport
            className="w-full overflow-x-auto overscroll-x-contain lg:overflow-hidden scrollbar-none py-3"
          >
            <div
              data-identification-track
              className="flex items-stretch gap-5 sm:gap-7 lg:gap-8 pl-4 sm:pl-8 lg:pl-16 pr-6 sm:pr-10 lg:pr-20 w-max snap-x snap-mandatory lg:snap-none"
            >
              {PHOTO_MOTIVES.map((motive) => (
                <article
                  key={motive.id}
                  data-identification-card
                  className="snap-center group w-[84vw] max-w-[340px] sm:w-[48vw] sm:max-w-[400px] lg:w-[32vw] lg:max-w-[420px] shrink-0 relative bg-surface-page border border-border-default rounded-3xl overflow-hidden shadow-lg shadow-plum-950/[0.06] transition-all duration-300 hover:border-gold-400/70 hover:shadow-xl flex flex-col"
                >
                  {/* Fotografía editorial escalada al viewport para garantizar visibilidad completa */}
                  <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-[min(25dvh,225px)] shrink-0 overflow-hidden bg-plum-950">
                    <Image
                      data-identification-photo
                      src={motive.imageSrc}
                      alt={motive.imageAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 48vw, 420px"
                      style={{ objectPosition: motive.imagePosition }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Cuerpo editorial */}
                  <div className="p-5 sm:p-6 lg:p-[min(2.6dvh,26px)] flex-1 flex flex-col justify-between gap-3.5 lg:gap-4">
                    <div>
                      <h3 className="font-display italic text-2xl lg:text-[clamp(1.35rem,2vw,1.65rem)] text-plum-950 font-normal leading-snug">
                        {motive.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-plum-600 font-medium mt-1">
                        {motive.subtitle}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-border-default/80">
                      <blockquote className="font-body italic text-xs sm:text-sm lg:text-[13.5px] text-plum-950/85 font-light leading-relaxed max-w-[40ch]">
                        <RichText
                          text={motive.firstPersonQuote}
                          strongClassName="font-semibold text-plum-950 not-italic"
                        />
                      </blockquote>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="lg:hidden px-4 sm:px-6 mt-3 type-label text-plum-600/80 text-center">
            Desliza hacia el costado
          </p>
        </div>
      </section>
    </IdentificationKinematicWrapper>
  );
}
