import React from "react";
import SplitContentSection from "@/components/sections/globales/SplitContentSection";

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
  image = "/tamara/tamara3.JPG",
  className = "",
}: FounderStoryProps) {
  const defaultDescription = (
    <div className="space-y-4 text-plum-600 type-body max-w-[56ch]">
      <p className="font-semibold text-plum-950 type-lead">
        Soy Tamara, y quiero acompañarte en este camino de regreso a tu alma.
      </p>

      <p>
        Mi encuentro con los Registros Akáshicos transformó la manera en que me
        relaciono con mi mundo interior y con mi propio camino espiritual.
      </p>

      <p>
        A lo largo de mi recorrido, descubrí en esta herramienta una forma
        profunda de explorar preguntas, reconocer mensajes y conectar con una
        sabiduría que nos invita a mirar nuestra vida desde otra perspectiva.
      </p>

      <p>
        Hoy comparto este conocimiento para acompañar a otras personas que
        sienten el llamado a explorar sus propios Registros.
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

      <blockquote className="my-5 border-l-2 border-gold-500 pl-4 font-display italic text-lg sm:text-xl text-plum-950 font-medium leading-snug">
        No vengo a decirte qué debes encontrar en tus Registros. Estoy aquí para
        enseñarte el camino y acompañarte mientras descubres tu propia
        experiencia.
      </blockquote>

    
    </div>
  );

  return (
    <SplitContentSection
      id={id}
      eyebrow={eyebrow}
      heading={heading}
      headingClassName="type-h2 text-plum-950"
      description={description ?? defaultDescription}
      image={image}
      imagePosition="right"
      imageObjectPosition="center 20%"
      theme="light"
      className={className}
    />
  );
}
