"use client";

import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface CountdownSnapshot {
  readonly started: boolean;
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
}

function computeRemaining(nowMs: number, targetMs: number): CountdownSnapshot {
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0 || Number.isNaN(diffMs)) {
    return { started: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return { started: false, days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export interface MembershipStartCountdownProps {
  readonly targetIso: string;
  readonly label?: string;
  readonly startedLabel?: string;
}

export default function MembershipStartCountdown({
  targetIso,
  label = "Comenzamos en",
  startedLabel = "Ciclo 2027 en curso · Inscripciones abiertas",
}: MembershipStartCountdownProps) {
  const targetMs = Date.parse(targetIso);
  const [snapshot, setSnapshot] = useState<CountdownSnapshot | null>(null);

  useEffect(() => {
    const tick = () => {
      setSnapshot(computeRemaining(Date.now(), targetMs));
    };

    tick();
    const timerId = window.setInterval(tick, 1000);
    return () => window.clearInterval(timerId);
  }, [targetMs]);

  if (snapshot?.started) {
    return (
      <div
        role="status"
        data-testid="membership-start-countdown"
        className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-secondary border border-gold-400/50 text-plum-950 font-sans text-xs font-semibold tracking-wide"
      >
        <Clock className="w-3.5 h-3.5 text-gold-700 shrink-0" aria-hidden="true" />
        <span>{startedLabel}</span>
      </div>
    );
  }

  const units = [
    { key: "days", label: "Días", value: snapshot ? padTwo(snapshot.days) : "--" },
    { key: "hours", label: "Horas", value: snapshot ? padTwo(snapshot.hours) : "--" },
    { key: "minutes", label: "Min", value: snapshot ? padTwo(snapshot.minutes) : "--" },
    { key: "seconds", label: "Seg", value: snapshot ? padTwo(snapshot.seconds) : "--" },
  ] as const;

  return (
    <div
      role="timer"
      aria-label="Cuenta regresiva para el inicio de Alma Presente"
      data-testid="membership-start-countdown"
      className="mt-7 w-full sm:w-auto max-w-full inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-3 sm:px-5 py-3.5 rounded-2xl bg-surface-page border border-border-default shadow-xs"
    >
      <div className="inline-flex items-center gap-1.5 text-gold-700">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="type-label text-plum-950">
          {label}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 max-w-full">
        {units.map((unit, index) => (
          <React.Fragment key={unit.key}>
            <div
              data-countdown-unit={unit.key}
              className="flex flex-col items-center justify-center min-w-[2.75rem] sm:min-w-[3.75rem] px-2 sm:px-2.5 py-1.5 rounded-xl bg-surface-secondary border border-border-default/80"
            >
              <span className="font-body text-base sm:text-xl font-extrabold leading-none tabular-nums text-plum-950">
                {unit.value}
              </span>
              <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.12em] font-semibold text-plum-600 leading-none">
                {unit.label}
              </span>
            </div>
            {index < units.length - 1 && (
              <span
                aria-hidden="true"
                className="font-body text-base font-bold text-gold-700/70 select-none"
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
