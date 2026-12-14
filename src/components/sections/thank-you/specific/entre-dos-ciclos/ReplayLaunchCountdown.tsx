"use client";

import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export interface ReplayLaunchCountdownProps {
  readonly deadlineIso: string;
  readonly label: string;
  readonly deadlineTag: string;
}

interface RemainingTime {
  readonly expired: boolean;
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
}

function computeRemaining(nowMs: number, targetMs: number): RemainingTime {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    expired: false,
    days: Math.floor(totalSec / 86_400),
    hours: Math.floor((totalSec % 86_400) / 3_600),
    minutes: Math.floor((totalSec % 3_600) / 60),
    seconds: totalSec % 60,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export default function ReplayLaunchCountdown({
  deadlineIso,
  label,
  deadlineTag,
}: ReplayLaunchCountdownProps) {
  const targetMs = Date.parse(deadlineIso);
  const [remaining, setRemaining] = useState<RemainingTime | null>(null);

  useEffect(() => {
    const update = () => {
      setRemaining(computeRemaining(Date.now(), targetMs));
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  if (remaining?.expired) {
    return (
      <div
        role="status"
        className="rounded-xl border border-gold-400/30 bg-[#1a0826]/85 px-4 py-3 text-center font-body text-xs sm:text-sm text-[#FFE4BE]"
      >
        La ventana de preventa finalizó. Explora las modalidades vigentes de Alma Presente y próximas fechas de Iniciación.
      </div>
    );
  }

  const units = [
    { key: "d", label: "Días", value: remaining ? padTwo(remaining.days) : "--" },
    { key: "h", label: "Hrs", value: remaining ? padTwo(remaining.hours) : "--" },
    { key: "m", label: "Min", value: remaining ? padTwo(remaining.minutes) : "--" },
    { key: "s", label: "Seg", value: remaining ? padTwo(remaining.seconds) : "--" },
  ] as const;

  return (
    <div
      role="timer"
      aria-label="Tiempo restante para el bono de lanzamiento de Alma Presente"
      className="rounded-2xl border border-gold-300/45 bg-gradient-to-r from-[#220c33]/95 via-[#2e1342]/95 to-[#220c33]/95 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 shadow-[0_10px_30px_rgba(10,2,18,0.45)]"
    >
      <div className="flex items-start sm:items-center gap-2.5 text-left">
        <span className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-300/50 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
          <Clock
            className="w-4 h-4 text-gold-300"
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
        <div>
          <p className="font-sans text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.16em] text-gold-200 leading-tight">
            {label}
          </p>
          <p className="font-body text-xs sm:text-sm text-white/90 leading-snug mt-0.5">
            {deadlineTag}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 shrink-0">
        {units.map((unit) => (
          <div
            key={unit.key}
            className="flex flex-col items-center justify-center min-w-[3.4rem] sm:min-w-[3.8rem] rounded-xl border border-gold-300/45 bg-plum-950/90 px-2 py-1.5"
          >
            <span className="font-mono text-base sm:text-xl font-bold leading-none tabular-nums text-white">
              {unit.value}
            </span>
            <span className="mt-1 font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-gold-200 leading-none">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
