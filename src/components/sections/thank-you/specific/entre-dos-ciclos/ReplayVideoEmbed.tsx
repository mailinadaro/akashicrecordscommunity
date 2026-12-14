import React from "react";
import { CalendarClock, PlayCircle } from "lucide-react";

export interface ReplayVideoEmbedProps {
  readonly embedUrl: string;
  readonly title: string;
  readonly badgeLabel: string;
  readonly helperNote: string;
}

export default function ReplayVideoEmbed({
  embedUrl,
  title,
  badgeLabel,
  helperNote,
}: ReplayVideoEmbedProps) {
  return (
    <section aria-labelledby="replay-video-heading" className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2
          id="replay-video-heading"
          className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-normal text-white leading-[1.2]"
        >
          <PlayCircle
            className="w-5 h-5 text-gold-300 shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>Grabación completa del encuentro</span>
        </h2>

        <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full border border-gold-400/40 bg-gold-500/15 text-[#FFF0D6] font-body text-xs font-medium">
          <CalendarClock
            className="w-3.5 h-3.5 text-gold-300 shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>{badgeLabel}</span>
        </span>
      </div>

      <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-gold-400/35 bg-[#12041b] shadow-[0_20px_50px_rgba(10,2,18,0.7)]">
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <p className="font-body text-xs sm:text-sm text-[#F7E3C6]/90 leading-relaxed">
        {helperNote}
      </p>
    </section>
  );
}
