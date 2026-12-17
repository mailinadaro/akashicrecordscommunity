import { MessageCircle } from "lucide-react";

export interface SupportFooterProps {
  readonly supportTitle: string;
  readonly whatsappButtonLabel: string;
  readonly whatsappUrl: string;
  readonly copyrightText: string;
}

export default function SupportFooter({
  supportTitle,
  whatsappButtonLabel,
  whatsappUrl,
  copyrightText,
}: SupportFooterProps) {
  return (
    <footer className="w-full border-t border-[#E8E4DD] bg-[#FBF9F5] py-14 sm:py-16 px-5 sm:px-8">
      <div className="mx-auto max-w-2xl text-center flex flex-col items-center">
        <p className="text-sm sm:text-base font-medium text-[#2D2D2D]">
          {supportTitle}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-[#C26D53] bg-white px-6 py-3 text-sm font-semibold text-[#C26D53] transition-colors duration-200 hover:bg-[#C26D53] hover:text-white"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>{whatsappButtonLabel}</span>
        </a>

        <p className="mt-8 text-xs text-[#2D2D2D]/60">{copyrightText}</p>
      </div>
    </footer>
  );
}
