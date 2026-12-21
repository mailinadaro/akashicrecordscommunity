"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Download, FileText, PlayCircle } from "lucide-react";
import type { PortalResourceItem } from "@/config/pages/lecturas-preparacion.config";

export interface ResourceCardProps {
  readonly resource: PortalResourceItem;
}

const STORAGE_KEY = "akashic_umbral_resources_v1";

export default function ResourceCard({ resource }: ResourceCardProps) {
  const isPdf = resource.kind === "pdf";
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        setDone(Boolean(parsed[resource.id]));
      }
    } catch {
      // Ignore storage errors
    }
  }, [resource.id]);

  function toggleDone() {
    setDone((prev) => {
      const nextVal = !prev;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
        parsed[resource.id] = nextVal;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      } catch {
        // Ignore storage errors
      }
      return nextVal;
    });
  }

  return (
    <article
      className={`group flex flex-col justify-between rounded-md border overflow-hidden transition-all duration-200 ${
        done
          ? "border-[#CDA150] bg-[#3A2214]"
          : "border-[#5A3A24] bg-[#351F12] hover:border-[#CDA150]/70"
      }`}
    >
      <div>
        {/* Real visual thumbnail / cover preview */}
        <a
          href={resource.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          {...(isPdf && resource.downloadFileName
            ? { download: resource.downloadFileName }
            : {})}
          className="relative block w-full aspect-video overflow-hidden bg-[#221208]"
        >
          <Image
            src={resource.thumbnailSrc}
            alt={resource.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B180C]/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-[#2B180C]/90 border border-[#CDA150]/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2CB7E]">
            {isPdf ? (
              <FileText className="w-3 h-3" aria-hidden="true" />
            ) : (
              <PlayCircle className="w-3 h-3" aria-hidden="true" />
            )}
            <span>{resource.formatBadge}</span>
          </div>

          <span className="absolute bottom-3 left-3 text-[11px] font-medium text-[#FAF6EE]/85">
            {resource.durationOrPages}
          </span>
        </a>

        <div className="p-6 sm:p-7">
          <h4 className="font-display text-2xl text-[#FAF6EE] font-semibold leading-snug">
            {resource.title}
          </h4>

          <p className="mt-3 text-sm leading-relaxed text-[#E7DAC5]">
            {resource.usageGuide}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#5A3A24]/80 flex flex-wrap items-center justify-between gap-3">
        <a
          href={resource.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          {...(isPdf && resource.downloadFileName
            ? { download: resource.downloadFileName }
            : {})}
          className="inline-flex items-center gap-2 rounded-sm bg-[#CDA150] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#231309] transition-colors duration-200 hover:bg-[#E5BC74]"
        >
          {isPdf ? (
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <PlayCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{resource.ctaLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={toggleDone}
          aria-pressed={done}
          className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 text-[11px] font-semibold transition-colors ${
            done
              ? "border-[#E5BC74] bg-[#E5BC74]/15 text-[#F2CB7E]"
              : "border-[#6B472E] bg-transparent text-[#D8C7AE] hover:border-[#CDA150]"
          }`}
        >
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{done ? "Completado" : "Marcar visto"}</span>
        </button>
      </div>
    </article>
  );
}
