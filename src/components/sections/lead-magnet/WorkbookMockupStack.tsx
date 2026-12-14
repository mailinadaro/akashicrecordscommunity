import React from "react";
import Image from "next/image";
import type { WorkbookPreviewPage } from "@/config/pages/workbook-lead-magnet.config";

export interface WorkbookMockupStackProps {
  readonly coverSrc: string;
  readonly coverAlt: string;
  readonly coverWidth: number;
  readonly coverHeight: number;
  readonly leftPeekPage: WorkbookPreviewPage;
  readonly rightPeekPage: WorkbookPreviewPage;
  readonly variant?: "hero" | "compact";
  readonly showFloralEngraving?: boolean;
}

export default function WorkbookMockupStack({
  coverSrc,
  coverAlt,
  coverWidth,
  coverHeight,
  leftPeekPage,
  rightPeekPage,
  variant = "hero",
  showFloralEngraving = false,
}: WorkbookMockupStackProps) {
  const isCompact = variant === "compact";

  return (
    <div
      className={
        isCompact
          ? "relative mx-auto w-full max-w-[320px] pt-2 pb-2"
          : "relative mx-auto w-full max-w-[350px] sm:max-w-[450px] lg:max-w-[500px] pt-3 pb-5"
      }
    >
      {showFloralEngraving && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute -top-10 -right-6 w-44 h-44 opacity-[0.15] mix-blend-multiply select-none"
        >
          <Image
            src="/grabados antiguos/vector flores.png"
            alt=""
            width={1080}
            height={1080}
            sizes="176px"
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Soft warm shadow base simulating printed A4 sheets resting on parchment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] bottom-1 h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(51,30,69,0.18)_0%,rgba(51,30,69,0)_72%)] blur-md"
      />

      <div
        className={
          isCompact
            ? "relative mx-auto flex items-center justify-center px-6 py-2"
            : "relative mx-auto flex items-center justify-center px-7 sm:px-9 py-2"
        }
      >
        {/* Left interior page peeking behind cover */}
        <div
          className={
            isCompact
              ? "absolute left-3 sm:left-4 top-5 w-[44%] -rotate-[7deg] overflow-hidden rounded-lg border border-border-default bg-surface-page shadow-[0_12px_28px_rgba(51,30,69,0.13)]"
              : "absolute left-1 sm:left-2 top-7 sm:top-9 w-[52%] -rotate-[6.5deg] overflow-hidden rounded-xl border border-border-default bg-surface-page shadow-[0_18px_42px_rgba(51,30,69,0.13)]"
          }
        >
          <Image
            src={leftPeekPage.src}
            alt={leftPeekPage.alt}
            width={leftPeekPage.width}
            height={leftPeekPage.height}
            sizes={
              isCompact
                ? "145px"
                : "(max-width: 640px) 185px, (max-width: 1024px) 235px, 260px"
            }
            className="w-full h-auto block"
          />
        </div>

        {/* Right interior page peeking behind cover */}
        <div
          className={
            isCompact
              ? "absolute right-3 sm:right-4 top-6 w-[44%] rotate-[7.5deg] overflow-hidden rounded-lg border border-border-default bg-surface-page shadow-[0_12px_28px_rgba(51,30,69,0.13)]"
              : "absolute right-1 sm:right-2 top-8 sm:top-10 w-[52%] rotate-[6.5deg] overflow-hidden rounded-xl border border-border-default bg-surface-page shadow-[0_18px_42px_rgba(51,30,69,0.13)]"
          }
        >
          <Image
            src={rightPeekPage.src}
            alt={rightPeekPage.alt}
            width={rightPeekPage.width}
            height={rightPeekPage.height}
            sizes={
              isCompact
                ? "145px"
                : "(max-width: 640px) 185px, (max-width: 1024px) 235px, 260px"
            }
            className="w-full h-auto block"
          />
        </div>

        {/* Original PDF cover front and center */}
        <div
          className={
            isCompact
              ? "relative z-10 w-[56%] -rotate-[1deg] overflow-hidden rounded-xl border border-gold-400/55 bg-surface-page shadow-[0_20px_44px_rgba(51,30,69,0.20)]"
              : "relative z-10 w-[64%] -rotate-[1deg] overflow-hidden rounded-2xl border border-gold-400/55 bg-surface-page shadow-[0_28px_66px_rgba(51,30,69,0.22)]"
          }
        >
          <Image
            src={coverSrc}
            alt={coverAlt}
            width={coverWidth}
            height={coverHeight}
            priority
            sizes={
              isCompact
                ? "190px"
                : "(max-width: 640px) 230px, (max-width: 1024px) 290px, 330px"
            }
            className="w-full h-auto block"
          />
        </div>
      </div>
    </div>
  );
}
