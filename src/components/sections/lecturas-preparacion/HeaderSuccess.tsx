import Image from "next/image";
import type { HeaderTimelineStep } from "@/config/pages/lecturas-preparacion.config";

export interface HeaderSuccessProps {
  readonly badgeText: string;
  readonly title: string;
  readonly subtitle: string;
  readonly bookmarkNotice: string;
  readonly timelineSteps: readonly HeaderTimelineStep[];
}

export default function HeaderSuccess({
  badgeText,
  title,
  subtitle,
  bookmarkNotice,
  timelineSteps,
}: HeaderSuccessProps) {
  return (
    <header className="relative w-full min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#FAF6EE] py-16 sm:py-20 px-5 sm:px-8">
      {/* Ambient Flow video background (Mexican chukum sanctuary) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/preparacion/hero-santuario-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/preparacion/hero-santuario-poster.jpg"
          className="motion-reduce:hidden absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/preparacion/hero-santuario.mp4" type="video/mp4" />
        </video>

        {/* Soft ivory veils so typography reads effortlessly while preserving the sanctuary atmosphere */}
        <div className="absolute inset-0 bg-[#FAF6EE]/78 md:bg-transparent md:bg-gradient-to-r md:from-[#FAF6EE]/95 md:via-[#FAF6EE]/80 md:to-[#FAF6EE]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/95 via-[#FAF6EE]/45 to-[#FAF6EE]/55" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="max-w-2xl">
          <p
            data-prep-hero
            className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E611E]"
          >
            {badgeText}
          </p>

          <h1
            data-prep-hero
            className="mt-5 font-display text-4xl sm:text-5xl md:text-[58px] leading-[1.06] tracking-[-0.015em] text-[#2B180C] font-semibold"
          >
            {title}
          </h1>

          <div
            data-prep-hero
            className="mt-5 h-px w-20 bg-gradient-to-r from-[#8E611E] to-[#CDA150]"
            aria-hidden="true"
          />

          <p
            data-prep-hero
            className="mt-5 font-display text-xl sm:text-2xl italic leading-relaxed text-[#4E3524]"
          >
            {subtitle}
          </p>
        </div>

        {/* Poetic 3-step hairline roadmap with frosted ivory scrim for 100% legibility */}
        <div
          data-prep-hero
          className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 rounded-sm border border-[#DFD2BD]/85 bg-[#FAF6EE]/85 backdrop-blur-sm px-6 py-6 shadow-[0_8px_24px_rgba(43,24,12,0.04)]"
        >
          {timelineSteps.map((item) => (
            <div key={item.step} className="text-left">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl italic text-[#8E611E]">
                  {item.step}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2B180C]">
                  {item.label}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#4E3524]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <p
          data-prep-hero
          className="mt-8 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#5C3F28] border-l-2 border-[#CDA150] pl-4"
        >
          {bookmarkNotice}
        </p>
      </div>
    </header>
  );
}
