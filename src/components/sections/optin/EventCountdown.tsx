"use client";

import React, { useEffect, useState } from "react";

export const ENTRE_DOS_CICLOS_START_ISO = "2026-12-12T10:00:00-06:00";
export const ENTRE_DOS_CICLOS_END_ISO = "2026-12-12T12:00:00-06:00";

export type CountdownStatus = "upcoming" | "live" | "ended";

export interface CountdownState {
  status: CountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function calculateCountdownState(
  nowMs: number,
  startMs: number,
  endMs: number
): CountdownState {
  if (nowMs >= endMs) {
    return { status: "ended", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs >= startMs) {
    return { status: "live", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const remainingSeconds = Math.floor((startMs - nowMs) / 1000);
  const days = Math.floor(remainingSeconds / 86_400);
  const hours = Math.floor((remainingSeconds % 86_400) / 3_600);
  const minutes = Math.floor((remainingSeconds % 3_600) / 60);
  const seconds = remainingSeconds % 60;

  return { status: "upcoming", days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export interface EventCountdownProps {
  targetIso?: string;
  endIso?: string;
}

export default function EventCountdown({
  targetIso = ENTRE_DOS_CICLOS_START_ISO,
  endIso = ENTRE_DOS_CICLOS_END_ISO,
}: EventCountdownProps = {}) {
  const startMs = Date.parse(targetIso);
  const endMs = Date.parse(endIso);
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    const update = () => {
      setCountdown(calculateCountdownState(Date.now(), startMs, endMs));
    };

    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, [startMs, endMs]);

  if (countdown?.status === "live") {
    return (
      <div
        role="status"
        data-testid="event-countdown"
        className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-[#160522]/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#FFF0D6] shadow-md"
      >
        <span>El encuentro está en vivo ahora</span>
      </div>
    );
  }

  if (countdown?.status === "ended") {
    return (
      <div
        role="status"
        data-testid="event-countdown"
        className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-[#160522]/85 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#FFE4BE]"
      >
        <span>Encuentro finalizado</span>
      </div>
    );
  }

  const units = [
    { key: "days", label: "Días", value: countdown ? padTwo(countdown.days) : "--" },
    { key: "hours", label: "Horas", value: countdown ? padTwo(countdown.hours) : "--" },
    { key: "minutes", label: "Min", value: countdown ? padTwo(countdown.minutes) : "--" },
    { key: "seconds", label: "Seg", value: countdown ? padTwo(countdown.seconds) : "--" },
  ] as const;

  return (
    <div
      role="timer"
      aria-label="Cuenta regresiva para Entre Dos Ciclos"
      data-testid="event-countdown"
      className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:gap-4 rounded-2xl border border-gold-400/35 lg:border-gold-300/70 bg-[#160522]/85 lg:bg-[#1a0729]/95 px-3 py-1.5 sm:px-3.5 sm:py-2 lg:px-5 lg:py-2.5 backdrop-blur-md shadow-md lg:shadow-[0_10px_30px_rgba(206,139,52,0.24)]"
    >
      <span className="text-[11px] sm:text-xs lg:text-xs font-medium lg:font-bold lg:uppercase lg:tracking-[0.15em] text-[#F5D7AD] lg:text-gold-200 pr-0.5">
        Comienza en
      </span>
      <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5">
        {units.map((unit, idx) => (
          <React.Fragment key={unit.key}>
            <div
              data-countdown-unit={unit.key}
              className="flex flex-col items-center justify-center min-w-[2.6rem] sm:min-w-[3rem] lg:min-w-[4.5rem] rounded-xl border border-gold-400/25 lg:border-gold-300/60 bg-white/[0.06] lg:bg-gradient-to-b lg:from-gold-400/25 lg:via-gold-500/12 lg:to-plum-950/90 px-1.5 py-1 lg:px-3 lg:py-2 lg:shadow-[inset_0_1px_0_rgba(255,235,190,0.32)]"
            >
              <span className="font-mono text-sm sm:text-base lg:text-2xl xl:text-[26px] font-bold leading-none tabular-nums text-white lg:text-[#FFF8EC]">
                {unit.value}
              </span>
              <span className="mt-0.5 lg:mt-1 text-[9.5px] sm:text-[10px] lg:text-[10.5px] font-medium lg:font-semibold uppercase tracking-wider text-[#F5D7AD] lg:text-gold-200 leading-none">
                {unit.label}
              </span>
            </div>
            {idx < units.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden lg:inline font-mono text-xl font-bold text-gold-300/80 select-none"
              >
                :
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
