import React from "react";
import SplitContentSection from "@/components/sections/globales/SplitContentSection";
import RichText from "@/components/ui/atoms/RichText";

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
  heading = "Una guía cercana en tu camino de regreso al alma.",
  description,
  image = "/tamara/tamara3.JPG",
  className = "",
}: FounderStoryProps) {
  const defaultDescription = (
    <div className="space-y-4 text-plum-600 type-body max-w-[56ch]">
      <p>
        <RichText
          text="Los Registros Akáshicos **no son un conocimiento reservado para unos pocos**. Son la memoria viva de tu propia alma, un campo al que todos podemos acceder cuando aprendemos a aquietar la mente y sintonizar con el corazón."
          strongClassName="font-semibold text-plum-950"
        />
      </p>
      <p>
        <RichText
          text="A lo largo de los años he acompañado a cientos de personas a **trascender la duda y el miedo al error**, ofreciendo un método estructurado, amoroso y libre de dogmas para canalizar con **autonomía y discernimiento**."
          strongClassName="font-semibold text-plum-950"
        />
      </p>
      <a
        href="https://youtu.be/knu33taErhQ?si=LXvFijxRVMe-SFpa&t=27"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver video del testimonio de una participante"
        className="block my-4"
      >
        <blockquote className="border-l-2 border-gold-500 pl-4 italic text-plum-950 font-display text-lg sm:text-xl leading-snug transition-colors duration-300 hover:text-gold-700">
          &ldquo;Me ha gustado mucho la forma en que Tamara lleva el curso: suave, natural, orgánica, profunda y entendible para todos.&rdquo;
        </blockquote>
      </a>
      <p>
        <RichText
          text="Mi compromiso en esta iniciación es brindarte **herramientas claras, cuidado energético y contención comunitaria** para que esta conexión se vuelva una práctica diaria viva."
          strongClassName="font-semibold text-plum-950"
        />
      </p>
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
