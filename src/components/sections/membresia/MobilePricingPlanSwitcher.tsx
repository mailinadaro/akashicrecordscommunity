"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

export interface MobilePricingPlanSwitcherProps {
  readonly idPrefix?: string;
  readonly desktopLayout?: "asymmetric" | "equal";
  readonly annualLabel: string;
  readonly annualPrice: string;
  readonly annualTag?: string;
  readonly quarterlyLabel: string;
  readonly quarterlyPrice: string;
  readonly quarterlyCard: React.ReactNode;
  readonly annualCard: React.ReactNode;
}

export default function MobilePricingPlanSwitcher({
  idPrefix = "plan",
  desktopLayout = "asymmetric",
  annualLabel,
  annualPrice,
  annualTag,
  quarterlyLabel,
  quarterlyPrice,
  quarterlyCard,
  annualCard,
}: MobilePricingPlanSwitcherProps) {
  const [selectedPlan, setSelectedPlan] = useState<"annual" | "quarterly">("annual");

  const gridClass =
    desktopLayout === "equal"
      ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
      : "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start";

  const quarterlyColClass =
    desktopLayout === "equal"
      ? "flex-col"
      : "lg:col-span-5 lg:sticky lg:top-24";

  const annualColClass =
    desktopLayout === "equal" ? "flex-col" : "lg:col-span-7";

  return (
    <div data-investment-switcher className="w-full">
      {/* Selector segmentado exclusivo mobile/tablet (< 1024px) */}
      <div className="lg:hidden mb-6">
        <div
          role="tablist"
          aria-label="Seleccionar modalidad de inscripción"
          className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-surface-page border border-border-default shadow-xs"
        >
          <button
            type="button"
            role="tab"
            id={`${idPrefix}-tab-annual`}
            aria-selected={selectedPlan === "annual"}
            aria-controls={`${idPrefix}-panel-annual`}
            onClick={() => setSelectedPlan("annual")}
            className={`min-h-[56px] px-3 py-2.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-center transition-all duration-200 cursor-pointer ${
              selectedPlan === "annual"
                ? "bg-plum-950 text-white shadow-sm ring-1 ring-gold-500/50"
                : "bg-transparent text-plum-600 hover:bg-surface-secondary"
            }`}
          >
            <span className="inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.12em] font-bold leading-tight">
              <Sparkles
                className={`w-3 h-3 shrink-0 ${
                  selectedPlan === "annual" ? "text-gold-400" : "text-gold-700"
                }`}
                aria-hidden="true"
              />
              <span>{annualLabel}</span>
            </span>
            <span
              className={`font-body text-xs font-semibold leading-tight ${
                selectedPlan === "annual" ? "text-gold-200" : "text-plum-950"
              }`}
            >
              {annualPrice}
              {annualTag ? ` · ${annualTag}` : ""}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            id={`${idPrefix}-tab-quarterly`}
            aria-selected={selectedPlan === "quarterly"}
            aria-controls={`${idPrefix}-panel-quarterly`}
            onClick={() => setSelectedPlan("quarterly")}
            className={`min-h-[56px] px-3 py-2.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-center transition-all duration-200 cursor-pointer ${
              selectedPlan === "quarterly"
                ? "bg-plum-950 text-white shadow-sm ring-1 ring-gold-500/50"
                : "bg-transparent text-plum-600 hover:bg-surface-secondary"
            }`}
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.12em] font-bold leading-tight">
              {quarterlyLabel}
            </span>
            <span
              className={`font-body text-xs font-semibold leading-tight ${
                selectedPlan === "quarterly" ? "text-gold-200" : "text-plum-950"
              }`}
            >
              {quarterlyPrice}
            </span>
          </button>
        </div>
      </div>

      {/* Grid en desktop; en mobile muestra el plan seleccionado */}
      <div className={gridClass}>
        <div
          id={`${idPrefix}-panel-quarterly`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-quarterly`}
          className={`${quarterlyColClass} ${
            selectedPlan === "quarterly"
              ? desktopLayout === "equal"
                ? "flex"
                : "block"
              : desktopLayout === "equal"
                ? "hidden lg:flex"
                : "hidden lg:block"
          }`}
        >
          {quarterlyCard}
        </div>

        <div
          id={`${idPrefix}-panel-annual`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-annual`}
          className={`${annualColClass} ${
            selectedPlan === "annual"
              ? desktopLayout === "equal"
                ? "flex"
                : "block"
              : desktopLayout === "equal"
                ? "hidden lg:flex"
                : "hidden lg:block"
          }`}
        >
          {annualCard}
        </div>
      </div>
    </div>
  );
}
