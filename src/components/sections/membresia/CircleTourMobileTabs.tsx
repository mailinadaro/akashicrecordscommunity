"use client";

import React, { useState } from "react";
import Image from "next/image";
import RichText from "@/components/ui/atoms/RichText";

export interface CircleTourMobileScreen {
  readonly id: string;
  readonly tabLabel: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface CircleTourMobileTabsProps {
  readonly screens: readonly CircleTourMobileScreen[];
}

export default function CircleTourMobileTabs({
  screens,
}: CircleTourMobileTabsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!screens.length) return null;

  const activeScreen = screens[activeIndex] ?? screens[0];
  const totalLabel = String(screens.length).padStart(2, "0");
  const currentLabel = String(activeIndex + 1).padStart(2, "0");

  return (
    <div className="lg:hidden w-full">
      {/* Selector táctil por pestañas (sin scroll horizontal anidado) */}
      <div
        role="tablist"
        aria-label="Recorrido por las pantallas de Circle"
        className="flex flex-wrap gap-2 mb-5"
      >
        {screens.map((screen, index) => {
          const isSelected = index === activeIndex;
          const numeral = String(index + 1).padStart(2, "0");

          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              id={`circle-tab-${screen.id}`}
              aria-selected={isSelected}
              aria-controls={`circle-panel-${screen.id}`}
              onClick={() => setActiveIndex(index)}
              className={`min-h-[44px] px-3.5 py-2 rounded-full font-sans text-[11px] uppercase tracking-[0.12em] font-semibold border transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 ${
                isSelected
                  ? "bg-plum-950 text-white border-plum-950 shadow-xs"
                  : "bg-surface-page text-plum-600 border-border-default hover:border-gold-500/60"
              }`}
            >
              <span
                className={isSelected ? "text-gold-300" : "text-gold-700"}
              >
                {numeral}
              </span>
              <span>{screen.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Tarjeta activa con copy claro + mockup único centrado */}
      <article
        id={`circle-panel-${activeScreen.id}`}
        role="tabpanel"
        aria-labelledby={`circle-tab-${activeScreen.id}`}
        className="rounded-3xl bg-surface-page border border-border-default p-5 sm:p-6 shadow-xs flex flex-col gap-5"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="block type-label text-gold-700">
              {activeScreen.tabLabel}
            </span>
            <span className="type-label text-plum-600/75">
              {currentLabel} / {totalLabel}
            </span>
          </div>

          <h3 className="type-h3 text-plum-950 mb-2">
            {activeScreen.title}
          </h3>

          <p className="type-body text-plum-600 max-w-[46ch]">
            <RichText
              text={activeScreen.description}
              strongClassName="font-semibold text-plum-950"
            />
          </p>
        </div>

        <div className="pt-1 flex items-center justify-center">
          <div className="relative h-[320px] sm:h-[360px] aspect-[9/19] rounded-[1.85rem] overflow-hidden border-[6px] border-plum-950 bg-plum-950 shadow-[0_18px_40px_-14px_rgba(51,30,69,0.28)]">
            <Image
              key={activeScreen.id}
              src={activeScreen.imageSrc}
              alt={activeScreen.imageAlt}
              fill
              sizes="(max-width: 640px) 170px, 195px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
