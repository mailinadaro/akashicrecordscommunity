import Image from "next/image";
import { ArrowUpRight, Headphones, PlayCircle } from "lucide-react";
import type { LecturasPreparacionConfig } from "@/config/pages/lecturas-preparacion.config";

export interface SessionLogisticsBlockProps {
  readonly firstTimeReading: LecturasPreparacionConfig["firstTimeReading"];
}

export default function SessionLogisticsBlock({
  firstTimeReading,
}: SessionLogisticsBlockProps) {
  return (
    <section
      aria-labelledby="first-time-reading-heading"
      className="w-full min-h-[100dvh] flex flex-col justify-center bg-[#EFE6D8] border-t border-[#DFD2BD] py-16 sm:py-24 px-5 sm:px-8"
    >
      <div
        data-prep-reveal
        className="mx-auto w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
      >
        <a
          href={firstTimeReading.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="md:col-span-6 relative block w-full aspect-video rounded-sm overflow-hidden bg-[#2B180C] border border-[#C9B393] shadow-[0_16px_40px_rgba(43,24,12,0.12)] group"
        >
          <Image
            src={firstTimeReading.thumbnailSrc}
            alt={firstTimeReading.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-[#2B180C]/25 group-hover:bg-[#2B180C]/10 transition-colors flex items-center justify-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-[#2B180C]/90 border border-[#E5BC74]/75 text-[#F2CB7E] shadow-lg">
              <PlayCircle className="w-7 h-7" aria-hidden="true" />
            </span>
          </div>
        </a>

        <div className="md:col-span-6 text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E611E]">
            {firstTimeReading.badge}
          </p>

          <h2
            id="first-time-reading-heading"
            className="mt-3 font-display text-3xl sm:text-5xl text-[#2B180C] font-semibold leading-[1.08]"
          >
            {firstTimeReading.title}
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4E3524]">
            {firstTimeReading.description}
          </p>

          <div className="mt-7">
            <a
              href={firstTimeReading.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#2B180C] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors duration-200 hover:bg-[#462916]"
            >
              <PlayCircle className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
              <span>{firstTimeReading.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            {firstTimeReading.audioTip ? (
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#5C3F28]">
                <Headphones
                  className="w-4 h-4 text-[#8E611E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{firstTimeReading.audioTip}</span>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
