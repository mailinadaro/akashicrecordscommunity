import React from "react";
import Image from "next/image";
import CircleTourScrollWrapper from "@/components/animations/CircleTourScrollWrapper";
import CircleTourMobileTabs from "@/components/sections/membresia/CircleTourMobileTabs";
import RichText from "@/components/ui/atoms/RichText";
import { CIRCLE_TOUR } from "@/data/almaPresenteData";

export default function CircleTourSection() {
  const { heading, subtitle, closingNote, screens } = CIRCLE_TOUR;

  return (
    <section
      id="tour-circle"
      aria-labelledby="circle-tour-heading"
      className="relative w-full bg-surface-lavender text-text-primary border-b border-border-default overflow-x-clip"
    >
      <CircleTourScrollWrapper>
        {/* Grabado sutil de la ballena de Akashic suavizando la sección */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-6 right-4 sm:top-10 sm:right-8 lg:top-12 lg:left-6 lg:right-auto w-36 sm:w-48 lg:w-56 opacity-[0.32] contrast-125 brightness-90 z-0"
        >
          <Image
            src="/grabados antiguos/grabadoballena1.png"
            alt=""
            width={420}
            height={420}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Pista de scroll en desktop para recorrer las 5 pantallas manteniendo el escenario fijo en 100dvh */}
        <div data-circle-runway className="relative z-10 w-full lg:h-[250vh]">
          {/* Escenario único de exactamente 100dvh en desktop */}
          <div
            data-circle-viewport
            className="lg:sticky lg:top-0 lg:h-[100dvh] lg:flex lg:items-center py-16 sm:py-20 lg:py-0"
          >
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Columna Izquierda: Título sticky + Carrusel horizontal en mobile / paso único en desktop */}
                <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
                  <div className="mb-7 lg:mb-10">
                    <h2
                      id="circle-tour-heading"
                      className="type-h2 text-plum-950 mb-3"
                    >
                      {heading}
                    </h2>
                    <p className="type-lead text-plum-600 max-w-[50ch]">
                      <RichText
                        text={subtitle}
                        strongClassName="font-semibold text-plum-950"
                      />
                    </p>
                  </div>

                  {/* Mobile / Tablet (< 1024px): Tabs táctiles sobre mockup único centrado */}
                  <CircleTourMobileTabs screens={screens} />

                  {/* Desktop (>= 1024px): Todos los pasos comparten slot y GSAP muestra solo el activo */}
                  <div className="hidden lg:grid lg:grid-cols-1 lg:grid-rows-1">
                    {screens.map((screen, index) => (
                      <article
                        key={screen.id}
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
                          <span className="block type-label text-gold-700 mb-2">
                            {screen.tabLabel}
                          </span>

                          <h3 className="type-h3 lg:text-[2.15rem] lg:leading-[1.16] text-plum-950 mb-2">
                            {screen.title}
                          </h3>

                          <p className="type-body text-plum-600 max-w-[46ch]">
                            <RichText
                              text={screen.description}
                              strongClassName="font-semibold text-plum-950"
                            />
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  <p className="mt-6 lg:mt-9 pt-5 border-t border-border-default/80 font-body text-xs sm:text-[13px] text-plum-600 font-light leading-relaxed max-w-[48ch]">
                    <RichText
                      text={closingNote}
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>
                </div>

                {/* Columna Derecha (desktop >= 1024px): Celular protagonista integrado directo sobre el fondo */}
                <div className="hidden lg:flex lg:col-span-6 items-center justify-center relative">
                  <div
                    className="absolute w-[340px] h-[340px] rounded-full bg-gold-500/12 blur-3xl pointer-events-none"
                    aria-hidden="true"
                  />

                  <div
                    data-circle-phone
                    className="relative h-[min(76dvh,620px)] aspect-[9/19] rounded-[2.6rem] overflow-hidden border-[8px] border-plum-950 bg-plum-950 shadow-[0_32px_70px_-20px_rgba(51,30,69,0.32)]"
                  >
                    {screens.map((screen, index) => (
                      <div
                        key={screen.id}
                        data-circle-screen={index}
                        className="absolute inset-0 will-change-transform"
                        style={{ opacity: index === 0 ? 1 : 0 }}
                      >
                        <Image
                          src={screen.imageSrc}
                          alt={screen.imageAlt}
                          fill
                          sizes="320px"
                          loading="eager"
                          className="object-cover object-top"
                        />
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
