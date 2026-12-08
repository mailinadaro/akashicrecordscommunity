import React from "react";
import Image from "next/image";
import { BookOpen, Heart, Eye, Sparkle, RefreshCw } from "lucide-react";
import RichText from "@/components/ui/atoms/RichText";
import { ScrollytellingCanvasWrapper } from "@/components/animations/ScrollytellingCanvasWrapper";
import gifFrames3 from "@/data/gifFrames3.json";

/* =========================================================================
   DATOS DECLARATIVOS (ESPAÑOL NEUTRO · 5 EJES + CONTENIDO DE LA BITÁCORA)
   ========================================================================= */

interface PracticePillar {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly IconComponent: React.ComponentType<{ className?: string }>;
}

interface JournalHighlight {
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

const PRACTICE_PILLARS: readonly PracticePillar[] = [
  {
    id: "pillar-conexion",
    name: "Conexión",
    summary: "Pausas breves en tu espacio sagrado.",
    IconComponent: Heart,
  },
  {
    id: "pillar-percepcion",
    name: "Percepción",
    summary: "Reconocer tus canales sutiles de lectura.",
    IconComponent: Eye,
  },
  {
    id: "pillar-practica",
    name: "Práctica",
    summary: "Aplicar las oraciones en lo cotidiano.",
    IconComponent: Sparkle,
  },
  {
    id: "pillar-integracion",
    name: "Integración",
    summary: "Anotar mensajes y avances reales.",
    IconComponent: BookOpen,
  },
  {
    id: "pillar-continuidad",
    name: "Continuidad",
    summary: "Sostener un hábito sereno y propio.",
    IconComponent: RefreshCw,
  },
];

const JOURNAL_HIGHLIGHTS: readonly JournalHighlight[] = [
  {
    label: "10 min al día",
    title: "Consignas breves",
    description: "Ejercicios guiados sin saturar tu agenda.",
  },
  {
    label: "Registro vivo",
    title: "Diario de lecturas",
    description: "Espacio para anotar preguntas y señales.",
  },
  {
    label: "A tu alcance",
    title: "Digital e imprimible",
    description: "Úsala en pantalla o imprímela en papel.",
  },
];

/* Posicionamiento CSS Grid 6 cols (fila 1: 3 cards, fila 2: 2 cards centradas) */
const PILLAR_GRID_CLASSES: readonly string[] = [
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2 md:col-start-2",
  "md:col-span-2 md:col-start-4",
];

/* =========================================================================
   COMPONENTE PRINCIPAL
   - Mobile (< md): secuencia vertical editorial limpia (sin trampa de doble eje)
   - Desktop (md+): scrollytelling del libro en 3 actos nítidos y escaneables
   ========================================================================= */

export default function TwentyOneDaysPracticeSection({
  id = "practica-21-dias",
  className = "",
}: {
  readonly id?: string;
  readonly className?: string;
}) {
  const posterSrc = `/giff 3/${gifFrames3[0]}`;

  return (
    <section
      id={id}
      aria-label="21 días de práctica a tu propio ritmo"
      className={`relative w-full bg-surface-tertiary overflow-x-clip overflow-y-visible border-b border-border-default ${className}`}
    >
      {/* =================================================================
          MOBILE (< 768px): FLUJO VERTICAL LIMPIO SIN CARGAR 300 FRAMES
          ================================================================= */}
      <div className="md:hidden relative w-full py-16 px-4 sm:px-6 overflow-hidden">
        {/* Fondo sutil estático del libro */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src={posterSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-surface-tertiary/85 via-surface-tertiary/80 to-surface-tertiary/92"
          />
        </div>

        <div className="relative z-10 max-w-xl mx-auto flex flex-col gap-6">
          {/* Bloque 1: Apertura */}
          <div className="bg-surface-page/95 border border-border-default p-6 rounded-3xl shadow-md text-center">
            <h2
              id="twenty-one-days-heading"
              className="type-h2 text-plum-950 mb-3"
            >
              21 días de práctica a tu propio ritmo
            </h2>
            <p className="type-body text-plum-600 mb-4">
              <RichText
                text="Entre encuentros tendrás un **recorrido asincrónico con consignas breves**, sin clases diarias adicionales."
                strongClassName="font-semibold text-plum-950"
              />
            </p>
            <p className="font-display italic text-base text-gold-700 font-medium">
              «La conexión se aprende; la confianza se construye practicando.»
            </p>
          </div>

          {/* Bloque 2: Cinco ejes en lista vertical limpia */}
          <div className="bg-surface-page/95 border border-border-default p-5 rounded-3xl shadow-md">
            <h3 className="type-h3 text-plum-950 text-center mb-4">
              Cinco ejes de práctica
            </h3>
            <ul className="divide-y divide-border-default/80">
              {PRACTICE_PILLARS.map((pillar) => {
                const Icon = pillar.IconComponent;
                return (
                  <li
                    key={pillar.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center gap-3.5"
                  >
                    <div className="shrink-0 w-9 h-9 rounded-xl bg-gold-500/12 border border-gold-400/30 flex items-center justify-center text-gold-700">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display italic text-lg text-plum-950 font-medium leading-tight">
                        {pillar.name}
                      </h4>
                      <p className="type-body text-plum-600 leading-snug">
                        {pillar.summary}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bloque 3: Tu Bitácora de Integración */}
          <div className="bg-surface-page/95 border border-border-default p-6 rounded-3xl shadow-md text-center">
            <span className="type-label text-gold-700 block mb-2">
              Incluida en la iniciación
            </span>
            <h3 className="type-h3-stage text-plum-950 mb-2.5">
              Tu Bitácora de Integración
            </h3>
            <p className="type-body text-plum-600 mb-5">
              <RichText
                text="Un cuaderno de acompañamiento **digital e imprimible** para sostener tu práctica entre encuentros."
                strongClassName="font-semibold text-plum-950"
              />
            </p>
            <div className="grid grid-cols-1 gap-3 text-left">
              {JOURNAL_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-surface-secondary border border-border-default p-3.5 rounded-2xl"
                >
                  <span className="type-label text-gold-700 block mb-1">
                    {item.label}
                  </span>
                  <h4 className="font-display italic text-lg text-plum-950 font-medium leading-snug">
                    {item.title}
                  </h4>
                  <p className="type-body text-plum-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          DESKTOP (md+): SCROLLYTELLING DEL LIBRO EN 3 ACTOS NÍTIDOS
          ================================================================= */}
      <div className="hidden md:block">
        <ScrollytellingCanvasWrapper
          folder="giff 3"
          frames={gifFrames3}
          theme="light"
          scrollHeight="h-[220vh]"
          desktopOnly
        >
          <div className="relative w-full h-full flex items-center justify-center pointer-events-auto">
            <div className="grid grid-cols-1 grid-rows-1 items-center justify-center w-full max-w-4xl mx-auto px-6">
              {/* ACTO 1: Apertura serena (3 elementos) */}
              <div
                data-scrolly-act="1"
                className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center py-4"
              >
                <div className="bg-surface-page/94 backdrop-blur-md border border-border-default p-8 lg:p-10 rounded-3xl shadow-xl shadow-plum-950/10 max-w-2xl mx-auto">
                  <h2 className="type-h2 text-plum-950 mb-3.5">
                    21 días de práctica a tu propio ritmo
                  </h2>

                  <p className="type-lead text-plum-600 max-w-[46ch] mx-auto mb-5">
                    <RichText
                      text="Entre encuentros tendrás un **recorrido asincrónico con consignas breves**, sin clases diarias adicionales."
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>

                  <p className="font-display italic text-lg lg:text-xl text-gold-700 font-medium border-t border-border-default/80 pt-4">
                    «La conexión se aprende; la confianza se construye practicando.»
                  </p>

                  <p className="mt-5 type-label text-plum-600/80">
                    Desliza para abrir la bitácora ↓
                  </p>
                </div>
              </div>

              {/* ACTO 2: Los 5 Ejes en grid 3+2 centrado (cero celda huérfana) */}
              <div
                data-scrolly-act="2"
                className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center py-4 min-w-0 w-full"
              >
                <div className="inline-block bg-surface-page/94 backdrop-blur-md px-6 py-2 rounded-full border border-border-default shadow-sm mb-5">
                  <h3 className="type-h3 text-plum-950">
                    Cinco ejes de práctica
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5 w-full max-w-4xl text-left">
                  {PRACTICE_PILLARS.map((pillar, index) => {
                    const Icon = pillar.IconComponent;
                    return (
                      <article
                        key={pillar.id}
                        className={`${PILLAR_GRID_CLASSES[index] ?? "md:col-span-2"} bg-surface-page/95 backdrop-blur-md border border-border-default p-5 rounded-2xl shadow-sm flex items-start gap-3.5`}
                      >
                        <div className="shrink-0 w-9 h-9 rounded-xl bg-gold-500/12 border border-gold-400/30 flex items-center justify-center text-gold-700 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display italic text-xl text-plum-950 font-medium leading-tight mb-1">
                            {pillar.name}
                          </h4>
                          <p className="type-body text-plum-600 leading-snug">
                            {pillar.summary}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* ACTO 3: La Bitácora de Integración (contenido real, sin repetir semanas) */}
              <div
                data-scrolly-act="3"
                className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center py-4"
              >
                <div className="bg-surface-page/94 backdrop-blur-md border border-border-default p-8 lg:p-9 rounded-3xl shadow-xl shadow-plum-950/10 max-w-2xl mx-auto w-full">
                  <span className="type-label text-gold-700 block mb-2">
                    Incluida en la iniciación
                  </span>

                  <h3 className="type-h3-stage text-plum-950 mb-3">
                    Tu Bitácora de Integración
                  </h3>

                  <p className="type-body text-plum-600 max-w-[46ch] mx-auto mb-6">
                    <RichText
                      text="Un cuaderno de acompañamiento **digital e imprimible** diseñado para acompañarte entre encuentros."
                      strongClassName="font-semibold text-plum-950"
                    />
                  </p>

                  <div className="grid grid-cols-3 gap-3 w-full text-left">
                    {JOURNAL_HIGHLIGHTS.map((item) => (
                      <div
                        key={item.title}
                        className="bg-surface-secondary border border-border-default p-4 rounded-2xl"
                      >
                        <span className="type-label text-gold-700 block mb-1">
                          {item.label}
                        </span>
                        <h4 className="font-display italic text-lg text-plum-950 font-medium leading-snug mb-1">
                          {item.title}
                        </h4>
                        <p className="type-body text-plum-600 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollytellingCanvasWrapper>
      </div>
    </section>
  );
}
