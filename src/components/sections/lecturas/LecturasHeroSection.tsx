import Image from "next/image";
import { ArrowDown, CalendarClock, Sparkles } from "lucide-react";
import { lecturasConfig } from "@/config/pages/lecturas.config";

export default function LecturasHeroSection() {
  const { hero, agendaMode } = lecturasConfig;
  const isSeasonal = agendaMode === "enero-2027";

  return (
    <section className="relative w-full bg-[#FBF9F5] text-[#2D2D2D] border-b border-[#E8E4DD]">
      <div className="container-editorial py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial copy column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="type-label text-[#946533] tracking-[0.2em] mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#CE8B34]" aria-hidden="true" />
              {hero.eyebrow}
            </span>

            <h1 className="font-display text-[2.25rem] sm:text-[2.85rem] lg:text-[3.5rem] leading-[1.12] tracking-[-0.02em] text-[#331E45] font-medium">
              {hero.title}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4A3F44] max-w-2xl font-light">
              {hero.subtitle}
            </p>

            {isSeasonal ? (
              <div className="mt-6 inline-flex items-start sm:items-center gap-2.5 rounded-md border border-[#E8E4DD] bg-[#FFFFFF] px-4 py-3 text-sm text-[#4A3F44] shadow-[0_1px_2px_rgba(51,30,69,0.04)]">
                <CalendarClock
                  className="w-4 h-4 text-[#C26D53] shrink-0 mt-0.5 sm:mt-0"
                  aria-hidden="true"
                />
                <span>{hero.agendaNoticeSeasonal}</span>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={hero.ctaHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#331E45] px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#946533]"
              >
                {hero.ctaLabel}
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryLinkHref}
                className="inline-flex items-center justify-center rounded-md border border-[#E8E4DD] bg-white px-5 py-3.5 text-sm font-medium text-[#331E45] transition-colors duration-200 hover:border-[#CE8B34] hover:text-[#946533]"
              >
                {hero.secondaryLinkLabel}
              </a>
            </div>
          </div>

          {/* Editorial portrait column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-lg border border-[#E8E4DD] bg-[#F3F0EA] shadow-[0_14px_40px_rgba(51,30,69,0.08)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={hero.portraitSrc}
                  alt={hero.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
