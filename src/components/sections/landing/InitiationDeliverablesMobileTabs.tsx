"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import RichText from "@/components/ui/atoms/RichText";

export type DeliverableDisplayMode = "editorial" | "cutout" | "phone";

export interface DeliverableMobileItem {
  readonly id: string;
  readonly tabLabel: string;
  readonly formatLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly displayMode?: DeliverableDisplayMode;
}

export interface InitiationDeliverablesMobileTabsProps {
  readonly items: readonly DeliverableMobileItem[];
}

export default function InitiationDeliverablesMobileTabs({
  items,
}: InitiationDeliverablesMobileTabsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!items.length) return null;

  const activeItem = items[activeIndex] ?? items[0];
  const totalLabel = String(items.length).padStart(2, "0");
  const currentLabel = String(activeIndex + 1).padStart(2, "0");

  const goPrev = () =>
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  const goNext = () =>
    setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));

  return (
    <div className="lg:hidden w-full">
      {/* Selector táctil compacto 01..08 */}
      <div
        role="tablist"
        aria-label="Recursos y materiales de la iniciación"
        className="flex flex-wrap gap-1.5 sm:gap-2 mb-5"
      >
        {items.map((item, index) => {
          const isSelected = index === activeIndex;
          const numeral = String(index + 1).padStart(2, "0");

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`deliverable-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`deliverable-panel-${item.id}`}
              onClick={() => setActiveIndex(index)}
              className={`min-h-[44px] px-3 py-2 rounded-full font-sans text-[11px] uppercase tracking-[0.11em] font-semibold border transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 ${
                isSelected
                  ? "bg-plum-950 text-white border-plum-950 shadow-xs"
                  : "bg-surface-page text-plum-600 border-border-default hover:border-gold-500/60"
              }`}
            >
              <span className={isSelected ? "text-gold-300" : "text-gold-700"}>
                {numeral}
              </span>
              <span>{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Tarjeta activa con copy escaneable + mockup 4:5 centrado */}
      <article
        id={`deliverable-panel-${activeItem.id}`}
        role="tabpanel"
        aria-labelledby={`deliverable-tab-${activeItem.id}`}
        className="rounded-3xl bg-surface-page border border-border-default p-5 sm:p-6 shadow-xs flex flex-col gap-5"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="block type-label text-gold-700">
              {activeItem.formatLabel}
            </span>
            <span className="type-label text-plum-600/75">
              {currentLabel} / {totalLabel}
            </span>
          </div>

          <h3 className="type-h3 text-plum-950 mb-1">{activeItem.title}</h3>

          <p className="font-sans text-xs sm:text-sm font-semibold text-gold-700 mb-2.5">
            {activeItem.subtitle}
          </p>

          <p className="type-body text-plum-600 max-w-[48ch]">
            <RichText
              text={activeItem.description}
              strongClassName="font-semibold text-plum-950"
            />
          </p>
        </div>

        {/* Mockup editorial 3:4 adaptado al formato del asset */}
        <div className="pt-1 flex items-center justify-center">
          <div
            className={`relative w-full max-w-[280px] sm:max-w-[310px] aspect-[3/4] rounded-2xl overflow-hidden border border-border-default shadow-[0_18px_40px_-14px_rgba(51,30,69,0.22)] ${
              activeItem.displayMode === "cutout"
                ? "bg-gradient-to-br from-surface-page via-surface-secondary to-surface-tertiary p-5 flex items-center justify-center"
                : activeItem.displayMode === "phone"
                  ? "bg-gradient-to-br from-surface-page via-surface-lavender to-surface-secondary flex items-center justify-center p-4"
                  : "bg-surface-tertiary"
            }`}
          >
            {activeItem.displayMode === "phone" ? (
              <div className="relative h-full aspect-[9/19] rounded-[1.55rem] overflow-hidden border-[5px] border-plum-950 bg-plum-950 shadow-[0_16px_36px_-12px_rgba(51,30,69,0.35)]">
                <Image
                  key={activeItem.id}
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="190px"
                  className="object-cover object-top"
                />
              </div>
            ) : activeItem.displayMode === "cutout" ? (
              <div className="relative w-full h-full">
                <Image
                  key={activeItem.id}
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 640px) 250px, 280px"
                  className="object-contain object-center drop-shadow-[0_18px_28px_rgba(51,30,69,0.2)]"
                />
              </div>
            ) : (
              <Image
                key={activeItem.id}
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 640px) 280px, 310px"
                className="object-cover object-center"
              />
            )}
          </div>
        </div>

        {/* Navegación rápida Anterior / Siguiente */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-border-default/70">
          <button
            type="button"
            onClick={goPrev}
            className="min-h-[44px] px-3.5 py-2 rounded-full border border-border-default text-plum-950 type-label inline-flex items-center gap-1.5 hover:border-gold-500/60 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="min-h-[44px] px-3.5 py-2 rounded-full bg-plum-950 text-white type-label inline-flex items-center gap-1.5 hover:bg-plum-950/90 transition-colors cursor-pointer"
          >
            <span>Siguiente</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}
