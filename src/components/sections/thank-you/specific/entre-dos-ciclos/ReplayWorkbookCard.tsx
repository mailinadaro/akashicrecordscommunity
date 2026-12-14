import React from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import WorkbookMockupStack from "@/components/sections/lead-magnet/WorkbookMockupStack";
import { workbookLeadMagnetConfig } from "@/config/pages/workbook-lead-magnet.config";

export interface ReplayWorkbookCardProps {
  readonly title: string;
  readonly formatSummary: string;
  readonly description: string;
  readonly downloadPath: string;
  readonly downloadFileName: string;
  readonly downloadButtonLabel: string;
  readonly driveUrl: string;
  readonly driveLinkLabel: string;
}

export default function ReplayWorkbookCard({
  title,
  formatSummary,
  description,
  downloadPath,
  downloadFileName,
  downloadButtonLabel,
  driveUrl,
  driveLinkLabel,
}: ReplayWorkbookCardProps) {
  const { currentEdition } = workbookLeadMagnetConfig;
  const [bienvenidaPage, , ejercicioUnoPage] = currentEdition.previewPages;

  return (
    <section
      aria-labelledby="replay-workbook-heading"
      className="rounded-2xl border border-gold-400/30 bg-white/[0.04] overflow-hidden shadow-lg backdrop-blur-md"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-center">
        <div className="relative md:col-span-5 flex items-center justify-center p-5 sm:p-6 bg-gradient-to-br from-[#2a123e]/90 via-[#1d0a2c]/95 to-[#150621] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(206,139,52,0.22)_0%,transparent_70%)]"
          />
          <WorkbookMockupStack
            coverSrc={currentEdition.previewCoverSrc}
            coverAlt={currentEdition.previewCoverAlt}
            coverWidth={currentEdition.previewCoverWidth}
            coverHeight={currentEdition.previewCoverHeight}
            leftPeekPage={bienvenidaPage}
            rightPeekPage={ejercicioUnoPage}
            variant="compact"
          />
        </div>

        <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center gap-3.5 text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-body font-medium text-[#F5D7AD]">
            <FileText
              className="w-4 h-4 text-gold-300 shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{formatSummary}</span>
          </div>

          <h2
            id="replay-workbook-heading"
            className="font-display italic font-normal text-2xl sm:text-3xl leading-[1.2] pb-1 text-white"
          >
            {title}
          </h2>

          <p className="font-body text-xs sm:text-sm text-white/90 leading-relaxed max-w-[52ch]">
            {description}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={downloadPath}
              download={downloadFileName}
              className="group inline-flex items-center justify-center gap-2 h-11 sm:h-12 rounded-xl bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-5 font-body text-xs sm:text-sm font-bold uppercase tracking-wider text-plum-950 shadow-lg shadow-gold-500/25 transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap"
            >
              <Download
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>{downloadButtonLabel}</span>
            </a>

            <a
              href={driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-11 sm:h-12 px-4 rounded-xl border border-gold-400/40 bg-plum-950/60 hover:bg-plum-950/90 hover:border-gold-300 text-xs sm:text-sm font-body font-medium text-[#FFF0D6] transition-colors duration-200 active:scale-[0.98] whitespace-nowrap"
            >
              <span>{driveLinkLabel}</span>
              <ExternalLink
                className="w-3.5 h-3.5 text-gold-300 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
