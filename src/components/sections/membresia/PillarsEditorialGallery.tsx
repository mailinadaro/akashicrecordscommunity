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
      {/* Desktop (>= 1024px): 3 Portales Editoriales Expandibles Luminosos */}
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
              className={`group relative overflow-hidden rounded-3xl text-left border bg-surface-secondary transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 ${
                isActive
                  ? "flex-[2.4] border-gold-700/45 shadow-[0_28px_70px_-24px_rgba(51,30,69,0.2)]"
                  : "flex-[1] border-border-default hover:border-gold-700/45"
              }`}
            >
              {/* Fotografía editorial luminosa */}
              <Image
                src={pillar.imageSrc}
                alt={pillar.imageAlt}
                fill
                sizes={isActive ? "52vw" : "24vw"}
                style={{ objectPosition: pillar.imagePosition ?? "50% 50%" }}
                className={`object-cover transition-transform duration-1000 ease-out ${
                  isActive ? "scale-100 brightness-[1.03]" : "scale-105 brightness-[1.06]"
                }`}
              />

              {/* Velo marfil claro para lectura nítida en texto oscuro sobre claro */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isActive
                    ? "bg-gradient-to-t from-[#FAF9F7] via-[#FAF9F7]/90 via-42% to-white/10"
                    : "bg-gradient-to-t from-[#FAF9F7]/98 via-[#FAF9F7]/80 via-48% to-white/25"
                }`}
              />

              {/* Encabezado superior del portal */}
              <div className="absolute top-6 inset-x-6 z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-xs border border-gold-700/25 px-3.5 py-1 font-sans text-[11px] uppercase tracking-[0.18em] font-bold text-plum-950 shadow-xs">
                  <span>{pillar.numeral}</span>
                </span>

                <span
                  aria-hidden="true"
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-500 shadow-xs ${
                    isActive
                      ? "bg-surface-action-gold border-surface-action-gold text-text-on-gold rotate-45"
                      : "bg-white/92 border-gold-700/35 text-plum-950"
                  }`}
                >
                  <Plus className="w-4 h-4 stroke-[2.25]" />
                </span>
              </div>

              {/* Contenido inferior en texto oscuro de alto contraste */}
              <div className="absolute inset-x-0 bottom-0 p-7 xl:p-9 z-10 flex flex-col justify-end">
                <span
                  className={`block font-display uppercase tracking-[0.1em] font-semibold text-plum-950 leading-none transition-all duration-500 ${
                    isActive
                      ? "text-3xl xl:text-[2.35rem] mb-2"
                      : "text-2xl xl:text-[1.75rem] mb-1.5"
                  }`}
                >
                  {pillar.essenceTag}
                </span>

                <h3
                  className={`font-display italic font-normal text-plum-950/90 transition-all duration-500 ${
                    isActive
                      ? "text-xl xl:text-[1.6rem] leading-snug mb-3"
                      : "text-base xl:text-lg leading-snug text-plum-950/80"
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
                    <p className="font-body text-sm sm:text-[15px] leading-relaxed font-normal text-plum-950/85 max-w-[42ch] pt-0.5">
                      <RichText
                        text={pillar.description}
                        strongClassName="font-semibold text-plum-950"
                      />
                    </p>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile / Tablet (< 1024px): Acordeón fotográfico táctil luminoso */}
      <div className="lg:hidden flex flex-col gap-4">
        {pillars.map((pillar, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={pillar.numeral}
              type="button"
              aria-expanded={isActive}
              onClick={() => setActiveIndex(index)}
              className={`relative w-full overflow-hidden rounded-3xl text-left border bg-surface-secondary transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 ${
                isActive
                  ? "min-h-[340px] sm:min-h-[380px] border-gold-700/45 shadow-lg shadow-plum-950/10"
                  : "min-h-[140px] border-border-default"
              }`}
            >
              <Image
                src={pillar.imageSrc}
                alt={pillar.imageAlt}
                fill
                sizes="100vw"
                style={{ objectPosition: pillar.imagePosition ?? "50% 50%" }}
                className="object-cover brightness-[1.04]"
              />

              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-[#FAF9F7] via-[#FAF9F7]/90 via-55% to-white/15"
                    : "bg-gradient-to-t from-[#FAF9F7]/96 via-[#FAF9F7]/84 to-white/35"
                }`}
              />

              <div className="relative z-10 h-full min-h-[inherit] p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-xs border border-gold-700/25 px-3 py-1 font-sans text-[11px] uppercase tracking-[0.18em] font-bold text-plum-950 shadow-xs">
                    <span>{pillar.numeral}</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 shadow-xs ${
                      isActive
                        ? "bg-surface-action-gold border-surface-action-gold text-text-on-gold rotate-45"
                        : "bg-white/92 border-gold-700/35 text-plum-950"
                    }`}
                  >
                    <Plus className="w-4 h-4 stroke-[2.25]" />
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="block font-display uppercase tracking-[0.1em] font-semibold text-2xl sm:text-3xl text-plum-950 leading-none">
                    {pillar.essenceTag}
                  </span>

                  <h3 className="font-display italic text-lg sm:text-xl text-plum-950/90 font-normal leading-snug">
                    {pillar.title}
                  </h3>

                  {isActive && (
                    <p className="font-body text-sm sm:text-[15px] leading-relaxed font-normal text-plum-950/85 max-w-[44ch] pt-1">
                      <RichText
                        text={pillar.description}
                        strongClassName="font-semibold text-plum-950"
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
