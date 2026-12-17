import type { PainDreamBridgeContent } from "@/config/pages/lecturas-v2.config";

export interface PainDreamBridgeProps {
  readonly content: PainDreamBridgeContent;
}

export default function PainDreamBridge({ content }: PainDreamBridgeProps) {
  return (
    <section
      aria-labelledby="lecturas-v2-bridge-heading"
      className="w-full bg-[#FFFFFF] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Clear editorial definition */}
          <div data-v2-reveal className="lg:col-span-5">
            <h2
              id="lecturas-v2-bridge-heading"
              className="font-display text-[2rem] sm:text-[2.45rem] lg:text-[2.7rem] leading-[1.15] tracking-[-0.015em] text-[#2D2D2D] font-medium"
            >
              {content.sectionTitle}
            </h2>

            <div
              className="mt-6 h-px w-14 bg-[#D4AF37]"
              aria-hidden="true"
            />

            <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-[#2D2D2D]/80 font-light max-w-[52ch]">
              {content.introParagraph}
            </p>
          </div>

          {/* Right column: 3 observable situations separated by fine hairlines */}
          <div className="lg:col-span-7">
            <h3
              data-v2-reveal
              className="font-display text-2xl sm:text-[1.75rem] leading-snug text-[#2D2D2D] font-medium"
            >
              {content.bridgeHeading}
            </h3>

            <ol
              data-v2-stagger-group
              className="mt-6 divide-y divide-[#E8E4DD] border-t border-b border-[#E8E4DD]"
            >
              {content.items.map((item) => (
                <li
                  key={item.number}
                  data-v2-stagger-item
                  className="py-6 sm:py-7 flex items-start gap-5 sm:gap-7"
                >
                  <span
                    className="font-display text-2xl sm:text-3xl leading-none text-[#D4AF37] font-medium shrink-0 pt-0.5 tabular-nums"
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#2D2D2D]/85 font-light">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
