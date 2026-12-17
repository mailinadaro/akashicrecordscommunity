import { Calendar, Video, ShieldCheck } from "lucide-react";
import type { LiveLogisticsContent } from "@/config/pages/lecturas-v2.config";

export interface LiveLogisticsBarProps {
  readonly content: LiveLogisticsContent;
}

const BADGE_ICONS = [Calendar, Video, ShieldCheck] as const;

export default function LiveLogisticsBar({ content }: LiveLogisticsBarProps) {
  return (
    <section
      aria-labelledby="lecturas-v2-logistics-heading"
      className="w-full bg-[#FAF7F2] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial py-20 sm:py-24">
        <div data-v2-reveal className="max-w-2xl">
          <h2
            id="lecturas-v2-logistics-heading"
            className="font-display text-[2rem] sm:text-[2.45rem] lg:text-[2.7rem] leading-[1.15] tracking-[-0.015em] text-[#2D2D2D] font-medium"
          >
            {content.sectionTitle}
          </h2>
        </div>

        {/* 3-step horizontal flow */}
        <ol
          data-v2-stagger-group
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {content.steps.map((step) => (
            <li
              key={step.number}
              data-v2-stagger-item
              className="flex flex-col rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl leading-none text-[#D4AF37] font-medium tabular-nums">
                  {step.number}
                </span>
                <span
                  className="h-px flex-1 bg-[#E8E4DD]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-display text-[1.45rem] sm:text-[1.6rem] leading-[1.2] text-[#2D2D2D] font-medium">
                {step.title}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#2D2D2D]/80 font-light">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Bottom sage logistics strip */}
        <div
          data-v2-reveal
          className="mt-8 flex flex-wrap items-center justify-start md:justify-center gap-3"
        >
          {content.logisticsBadges.map((badge, index) => {
            const Icon = BADGE_ICONS[index % BADGE_ICONS.length];
            return (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-[#7C8B7A]/30 bg-[#FFFFFF] px-4 py-2 text-xs sm:text-[13px] font-medium text-[#4E5C4C]"
              >
                <Icon
                  className="w-3.5 h-3.5 text-[#7C8B7A] shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
