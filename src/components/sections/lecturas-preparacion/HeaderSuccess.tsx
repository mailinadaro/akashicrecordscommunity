import { Bookmark } from "lucide-react";

export interface HeaderSuccessProps {
  readonly badgeText: string;
  readonly title: string;
  readonly subtitle: string;
  readonly bookmarkNotice: string;
}

export default function HeaderSuccess({
  badgeText,
  title,
  subtitle,
  bookmarkNotice,
}: HeaderSuccessProps) {
  return (
    <header className="w-full pt-14 pb-10 sm:pt-20 sm:pb-14 px-5 sm:px-8">
      <div className="mx-auto max-w-3xl text-center flex flex-col items-center">
        <span className="inline-flex items-center rounded-full bg-[#7C8B7A]/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C8B7A]">
          {badgeText}
        </span>

        <h1 className="mt-6 font-display text-3xl sm:text-4xl md:text-5xl leading-[1.14] tracking-[-0.015em] text-[#2D2D2D] font-medium">
          {title}
        </h1>

        <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#2D2D2D]/85 max-w-2xl font-light">
          {subtitle}
        </p>

        <div className="mt-8 w-full max-w-2xl rounded-lg border border-[#E8E4DD] bg-white/80 px-5 py-4 text-left flex items-start gap-3">
          <Bookmark
            className="w-4 h-4 text-[#C26D53] shrink-0 mt-1"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm leading-relaxed text-[#2D2D2D]/80">
            {bookmarkNotice}
          </p>
        </div>
      </div>
    </header>
  );
}
