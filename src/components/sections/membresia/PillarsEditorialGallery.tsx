"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import RichText from "@/components/ui/atoms/RichText";
import type { PillarItem } from "@/data/almaPresenteData";

export interface PillarsEditorialGalleryProps {
  readonly pillars: readonly PillarItem[];
}

export default function PillarsEditorialGallery({
  pillars,
}: PillarsEditorialGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!pillars.length) return null;

  return (
    <div className="w-full">
      {/* Desktop (>= 1024px): 3 Portales Editoriales Expandibles */}
      <div
        data-membership-reveal
        className="hidden lg:flex items-stretch gap-5 h-[500px] xl:h-[520px] w-full"
      >
        {pillars.map((pillar, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={pillar.numeral}
              type="button"
              aria-expanded={isActive}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className={`group relative overflow-hidden rounded-3xl text-left border transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                isActive
                  ? "flex-[2.4] border-gold-400/60 shadow-[0_28px_70px_-24px_rgba(51,30,69,0.28)]"
                  : "flex-[1] border-border-default hover:border-gold-400/45"
              }`}
            >
              {/* Fotografía editorial */}
              <Image
                src={pillar.imageSrc}
                alt={pillar.imageAlt}
                fill
                sizes={isActive ? "52vw" : "24vw"}
                style={{ objectPosition: pillar.imagePosition ?? "50% 50%" }}
                className={`object-cover transition-transform duration-1000 ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
              />

              {/* Velo atmosférico controlado */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isActive
                    ? "bg-gradient-to-t from-plum-950/92 via-plum-950/40 to-plum-950/10"
                    : "bg-gradient-to-t from-plum-950/92 via-plum-950/55 to-plum-950/35"
                }`}
              />

              {/* Encabezado superior del portal */}
              <div className="absolute top-6 inset-x-6 z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-plum-950/65 backdrop-blur-xs border border-gold-400/35 px-3.5 py-1 type-label text-gold-200">
                  <span>{pillar.numeral}</span>
                  {isActive && (
                    <>
                      <span className="text-gold-400/70">·</span>
                      <span>{pillar.essenceTag}</span>
                    </>
                  )}
                </span>

                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? "bg-gold-500 border-gold-500 text-plum-950 rotate-45"
                      : "bg-plum-950/50 border-gold-400/40 text-gold-200"
                  }`}
                >
                  <Plus className="w-4 h-4 stroke-[2.25]" />
                </span>
              </div>

              {/* Contenido inferior dosificado */}
              <div className="absolute inset-x-0 bottom-0 p-7 xl:p-9 z-10 flex flex-col justify-end">
                <h3
                  className={`text-white transition-all duration-500 ${
                    isActive
                      ? "type-h3-stage mb-3"
                      : "type-h3 text-white/90"
                  }`}
                >
                  {pillar.title}
                </h3>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="type-body text-gold-200/95 max-w-[38ch] pt-0.5">
                      <RichText
                        text={pillar.description}
                        strongClassName="font-semibold text-white"
                      />
                    </p>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile / Tablet (< 1024px): Acordeón fotográfico táctil */}
      <div className="lg:hidden flex flex-col gap-4">
        {pillars.map((pillar, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={pillar.numeral}
              type="button"
              aria-expanded={isActive}
              onClick={() => setActiveIndex(index)}
              className={`relative w-full overflow-hidden rounded-3xl text-left border transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                isActive
                  ? "min-h-[340px] sm:min-h-[380px] border-gold-400/60 shadow-lg shadow-plum-950/15"
                  : "min-h-[124px] border-border-default"
              }`}
            >
              <Image
                src={pillar.imageSrc}
                alt={pillar.imageAlt}
                fill
                sizes="100vw"
                style={{ objectPosition: pillar.imagePosition ?? "50% 50%" }}
                className="object-cover"
              />

              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-plum-950/95 via-plum-950/50 to-plum-950/20"
                    : "bg-plum-950/70"
                }`}
              />

              <div className="relative z-10 h-full min-h-[inherit] p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-plum-950/65 backdrop-blur-xs border border-gold-400/35 px-3 py-1 type-label text-gold-200">
                    <span>{pillar.numeral}</span>
                    <span className="text-gold-400/70">·</span>
                    <span>{pillar.essenceTag}</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "bg-gold-500 border-gold-500 text-plum-950 rotate-45"
                        : "bg-plum-950/50 border-gold-400/40 text-gold-200"
                    }`}
                  >
                    <Plus className="w-4 h-4 stroke-[2.25]" />
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="type-h3 text-white">{pillar.title}</h3>

                  {isActive && (
                    <p className="type-body text-gold-200/95 max-w-[42ch]">
                      <RichText
                        text={pillar.description}
                        strongClassName="font-semibold text-white"
                      />
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
