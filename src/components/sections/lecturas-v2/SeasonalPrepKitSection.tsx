import { FileText, PlayCircle, Sparkles, MessageCircle } from "lucide-react";
import type { SeasonalPrepKitContent } from "@/config/pages/lecturas-v2.config";

export interface SeasonalPrepKitSectionProps {
  readonly content: SeasonalPrepKitContent;
}

export default function SeasonalPrepKitSection({
  content,
}: SeasonalPrepKitSectionProps) {
  const pdfResources = content.resources.filter((item) => item.kind === "pdf");
  const videoResources = content.resources.filter(
    (item) => item.kind === "video"
  );

  return (
    <section
      aria-labelledby="lecturas-v2-prep-kit-heading"
      className="w-full bg-[#FFFFFF] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial py-20 sm:py-24 lg:py-28">
        {/* Centered intro */}
        <div data-v2-reveal className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6F1E]">
            <Sparkles
              className="w-3.5 h-3.5 text-[#D4AF37] shrink-0"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span>{content.kicker}</span>
          </p>

          <h2
            id="lecturas-v2-prep-kit-heading"
            className="mt-4 font-display text-[2rem] sm:text-[2.45rem] lg:text-[2.75rem] leading-[1.15] tracking-[-0.015em] text-[#2D2D2D] font-medium"
          >
            {content.sectionTitle}
          </h2>

          <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-[#2D2D2D]/80 font-light">
            {content.introText}
          </p>
        </div>

        {/* Balanced 2 + 3 resource grid (zero orphan cells) */}
        <div data-v2-stagger-group className="mt-12 space-y-6">
          {/* Row 1: 2 PDF guides */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pdfResources.map((resource, idx) => (
              <article
                key={resource.id}
                data-v2-stagger-item
                className="flex flex-col justify-between rounded-xl border border-[#E8E4DD] bg-[#FAF7F2] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C8B7A]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5C4C]">
                      <FileText
                        className="w-3.5 h-3.5 text-[#7C8B7A] shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>{resource.formatLabel}</span>
                    </span>
                    <span className="font-display text-lg text-[#D4AF37] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl leading-[1.2] text-[#2D2D2D] font-medium">
                    {resource.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.68] text-[#2D2D2D]/80 font-light">
                    {resource.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Row 2: 3 Video resources */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoResources.map((resource, idx) => (
              <article
                key={resource.id}
                data-v2-stagger-item
                className="flex flex-col justify-between rounded-xl border border-[#E8E4DD] bg-[#FBF9F5] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A5E14]">
                      <PlayCircle
                        className="w-3.5 h-3.5 text-[#B69024] shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>{resource.formatLabel}</span>
                    </span>
                    <span className="font-display text-lg text-[#D4AF37] tabular-nums">
                      0{pdfResources.length + idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.4rem] leading-[1.22] text-[#2D2D2D] font-medium">
                    {resource.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.68] text-[#2D2D2D]/80 font-light">
                    {resource.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Calm closing note about immediate WhatsApp delivery */}
        <div
          data-v2-reveal
          className="mx-auto mt-10 max-w-3xl rounded-xl border border-[#E8E4DD] border-l-4 border-l-[#D4AF37] bg-[#FAF7F2] px-6 py-5 flex items-start gap-3.5"
        >
          <MessageCircle
            className="w-5 h-5 text-[#C26D53] shrink-0 mt-0.5"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#2D2D2D]/85">
            {content.closingNote}
          </p>
        </div>
      </div>
    </section>
  );
}
