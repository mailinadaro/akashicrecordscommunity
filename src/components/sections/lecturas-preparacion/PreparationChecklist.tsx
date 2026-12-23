"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type {
  ChecklistLabels,
  LecturasPreparacionConfig,
} from "@/config/pages/lecturas-preparacion.config";

export interface PreparationChecklistProps {
  readonly onboarding: LecturasPreparacionConfig["onboarding"];
  readonly labels?: ChecklistLabels;
}

const DEFAULT_LABELS: ChecklistLabels = {
  progressLabel: "Tu avance",
  ofLabel: "de",
  readyLabel: "listos",
  imageAlt: "Cuaderno artesanal, pluma de bronce y taza de té en luz de mañana",
  storageKey: "akashic_preparacion_steps_v1",
};

export default function PreparationChecklist({
  onboarding,
  labels = DEFAULT_LABELS,
}: PreparationChecklistProps) {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(labels.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        setCompleted(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, [labels.storageKey]);

  function toggleStep(stepNumber: string) {
    setCompleted((prev) => {
      const next = { ...prev, [stepNumber]: !prev[stepNumber] };
      try {
        window.localStorage.setItem(labels.storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  const total = onboarding.steps.length;
  const doneCount = onboarding.steps.filter((s) => completed[s.stepNumber]).length;
  const progressPct = Math.round((doneCount / total) * 100);

  return (
    <section
      aria-labelledby="onboarding-checklist-heading"
      className="w-full min-h-[100dvh] flex flex-col justify-center bg-[#FAF6EE] py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left editorial column: poetic still-life + progress */}
        <div data-prep-reveal className="lg:col-span-5 lg:sticky lg:top-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8E611E]">
            {onboarding.eyebrow}
          </p>
          <h2
            id="onboarding-checklist-heading"
            className="mt-3 font-display text-3xl sm:text-4xl text-[#2B180C] font-semibold leading-[1.1]"
          >
            {onboarding.title}
          </h2>
          <p className="mt-3 font-display text-lg sm:text-xl italic leading-relaxed text-[#4E3524]">
            {onboarding.intro}
          </p>

          {/* Editorial progress bar */}
          <div className="mt-6 border-t border-[#DFD2BD] pt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#3B2415]">
              <span className="uppercase tracking-[0.14em] text-[11px] text-[#6B4C33]">
                {labels.progressLabel}
              </span>
              <span className="text-[#8E611E]">
                {doneCount} {labels.ofLabel} {total} {labels.readyLabel}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#EAE0D0]">
              <div
                className="h-full bg-gradient-to-r from-[#8E611E] to-[#CDA150] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="mt-7 relative aspect-[4/3] lg:aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm border border-[#DFD2BD] shadow-[0_14px_34px_rgba(43,24,12,0.08)]">
            <Image
              src="/preparacion/ritual-espacio-mesa.jpg"
              alt={labels.imageAlt}
              fill
              sizes="400px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right column: 6 poetic hairline rows (no generic icons or standard cards) */}
        <div
          data-prep-reveal
          className="lg:col-span-7 divide-y divide-[#DFD2BD] border-y border-[#DFD2BD]"
        >
          {onboarding.steps.map((step) => {
            const isChecked = Boolean(completed[step.stepNumber]);
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => toggleStep(step.stepNumber)}
                aria-pressed={isChecked}
                className="group w-full text-left py-6 sm:py-7 flex items-start gap-5 transition-colors hover:bg-[#F5ECDC]/45 px-2 sm:px-3"
              >
                <span className="font-display text-3xl italic font-medium text-[#9A6B21] shrink-0 leading-none pt-0.5">
                  {step.stepNumber}
                </span>

                <div className="flex-1 min-w-0">
                  <h3
                    className={`font-display text-xl sm:text-2xl font-semibold leading-snug transition-colors ${
                      isChecked ? "text-[#8E611E]" : "text-[#2B180C]"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E3524]">
                    {step.description}
                  </p>
                </div>

                <span
                  className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                    isChecked
                      ? "border-[#2B180C] bg-[#2B180C] text-[#F2CB7E]"
                      : "border-[#B89F7D] bg-transparent text-transparent group-hover:border-[#8E611E]"
                  }`}
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
