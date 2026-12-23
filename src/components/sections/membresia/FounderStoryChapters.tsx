"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import RichText from "@/components/ui/atoms/RichText";
import type { TamaraChapter } from "@/data/almaPresenteData";

export interface FounderStoryChaptersProps {
  readonly chapters: readonly TamaraChapter[];
}

export default function FounderStoryChapters({
  chapters,
}: FounderStoryChaptersProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!chapters.length) return null;

  const isFirst = activeIndex === 0;
  const nextIndex = isFirst ? Math.min(1, chapters.length - 1) : 0;
  const nextChapter = chapters[nextIndex];

  return (
    <div className="flex flex-col">
      {/* Selector minimalista subrayado de 2 capítulos */}
      <div
        role="tablist"
        aria-label="Historia de Tamara Ciriza"
        className="flex items-center gap-7 border-b border-border-default mb-5"
      >
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              role="tab"
              id={`tamara-tab-${chapter.id}`}
              aria-selected={isActive}
              aria-controls={`tamara-panel-${chapter.id}`}
              onClick={() => setActiveIndex(index)}
              className={`relative pb-3 font-sans text-xs uppercase tracking-[0.18em] font-semibold transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "text-plum-950"
                  : "text-plum-600/70 hover:text-plum-950"
              }`}
            >
              <span>{chapter.label}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-px h-[2px] rounded-full bg-surface-action-gold transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Contenedor superpuesto en el mismo slot (cero saltos de altura + SEO completo en DOM) */}
      <div className="grid grid-cols-1 grid-rows-1">
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={chapter.id}
              role="tabpanel"
              id={`tamara-panel-${chapter.id}`}
              aria-labelledby={`tamara-tab-${chapter.id}`}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 space-y-3.5 type-body text-plum-600 max-w-[56ch] transition-opacity duration-300 ${
                isActive
                  ? "opacity-100 visible"
                  : "opacity-0 invisible pointer-events-none select-none"
              }`}
            >
              {chapter.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <RichText
                    text={paragraph}
                    strongClassName="font-semibold text-plum-950"
                  />
                </p>
              ))}
            </div>
          );
        })}
      </div>

      {/* Invitación sutil para pasar al otro capítulo */}
      {nextChapter && chapters.length > 1 && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 hover:text-plum-950 transition-colors cursor-pointer group"
          >
            {isFirst ? (
              <>
                <span>Seguir leyendo: {nextChapter.label}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                <ArrowLeft
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>Volver a: {nextChapter.label}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
