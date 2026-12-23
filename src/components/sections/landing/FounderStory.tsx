import React from "react";
import Image from "next/image";
import MembershipRevealWrapper from "@/components/animations/MembershipRevealWrapper";

export interface FounderStoryProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  description?: React.ReactNode;
  image?: string;
  className?: string;
}

export default function FounderStory({
  id = "tamara",
  eyebrow = "Conoce a Tamara",
  heading = "El camino que hoy comparto, también comenzó con una búsqueda",
  description,
  image = "/tamara/tamara2-frameless.png",
  className = "",
}: FounderStoryProps) {
  const defaultDescription = (
    <div className="space-y-4 text-plum-600 type-body max-w-[56ch]">
      <p className="font-semibold text-plum-950 type-lead">
        Soy Tamara Ciriza, y quiero acompañarte en este camino de regreso a tu alma.
      </p>

      <p>
        Mi encuentro con los Registros Akáshicos comenzó a los 17 años y
        transformó la manera en que me relaciono con mi mundo interior. A lo
        largo de mi recorrido me formé como astróloga y terapeuta Gestalt, y he
        estudiado herramientas como el tarot y el chamanismo.
      </p>

      <p>
        Descubrí en los Registros una forma profunda de explorar preguntas,
        reconocer mensajes y conectar con una sabiduría que nos invita a mirar
        nuestra vida desde otra perspectiva.
      </p>

      <p>
        Creo que aprender este camino requiere algo más que conocer una
        oración: necesita tiempo, práctica, orientación y un espacio en el que
        puedas experimentar sin exigencias ni expectativas.
      </p>

      <p>
        Por eso creé esta iniciación: para ofrecerte un método claro,
        acompañarte en tus primeros pasos y ayudarte a construir una experiencia
        propia.
      </p>

      <blockquote className="my-5 border-l-2 border-gold-700 pl-4 font-display italic text-lg sm:text-xl text-plum-950 font-normal leading-snug">
        &ldquo;No vengo a decirte qué debes encontrar en tus Registros. Estoy
        aquí para enseñarte el camino y acompañarte mientras descubres tu propia
        experiencia.&rdquo;
      </blockquote>

      <p className="type-label text-gold-700 pt-1">
        Tamara Ciriza · Nos vemos en la Iniciación
      </p>
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative w-full bg-surface-tertiary/75 text-text-primary border-t border-b border-border-default overflow-x-clip pt-16 pb-0 sm:pt-20 sm:pb-0 lg:py-0 ${className}`}
    >
      <MembershipRevealWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-end">
            {/* Columna Texto */}
            <div
              data-membership-reveal
              className="lg:col-span-7 min-w-0 flex flex-col justify-center self-center lg:py-20 xl:py-24"
            >
              {eyebrow && (
                <span className="type-label text-gold-700 mb-3 block">
                  {eyebrow}
                </span>
              )}
              <h2
                id={`${id}-heading`}
                className="type-h2 text-plum-950 mb-6"
              >
                {heading}
              </h2>
              {description ?? defaultDescription}
            </div>

            {/* Columna Retrato PNG frameless a todo el alto de la sección */}
            <div className="lg:col-span-5 flex items-end justify-center self-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[460px] lg:max-w-none aspect-[3/4] lg:aspect-auto lg:h-[84dvh] xl:h-[88dvh] max-h-[780px]">
                <Image
                  src={image}
                  alt="Tamara Ciriza con rueda astrológica y grabado de pluma, astróloga y fundadora de Akashic Records Community"
                  fill
                  sizes="(max-width: 1024px) 460px, 560px"
                  className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(51,30,69,0.12)]"
                />
              </div>
            </div>
          </div>
        </div>
      </MembershipRevealWrapper>
    </section>
  );
}
