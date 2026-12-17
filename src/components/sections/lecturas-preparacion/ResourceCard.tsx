import { ArrowUpRight, Download, FileText, PlayCircle } from "lucide-react";
import type { PortalResourceItem } from "@/config/pages/lecturas-preparacion.config";

export interface ResourceCardProps {
  readonly resource: PortalResourceItem;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const isPdf = resource.kind === "pdf";

  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_3px_16px_rgba(45,45,45,0.03)] transition-colors duration-200 hover:border-[#D4AF37]/70">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F5] border border-[#E8E4DD] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7C8B7A]">
          {isPdf ? (
            <FileText className="w-3.5 h-3.5 text-[#C26D53]" aria-hidden="true" />
          ) : (
            <PlayCircle className="w-3.5 h-3.5 text-[#C26D53]" aria-hidden="true" />
          )}
          <span>{resource.formatBadge}</span>
        </div>

        <h4 className="mt-4 font-display text-2xl text-[#2D2D2D] font-medium leading-snug">
          {resource.title}
        </h4>

        <p className="mt-3 text-sm leading-relaxed text-[#2D2D2D]/80 font-light">
          {resource.usageGuide}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E8E4DD]/80">
        <a
          href={resource.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          {...(isPdf && resource.downloadFileName
            ? { download: resource.downloadFileName }
            : {})}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#C26D53] transition-colors duration-200 hover:text-[#2D2D2D]"
        >
          {isPdf ? (
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{resource.ctaLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
