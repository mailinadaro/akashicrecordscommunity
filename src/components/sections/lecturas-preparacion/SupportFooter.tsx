import Image from "next/image";
import { MessageCircle } from "lucide-react";

export interface SupportFooterProps {
  readonly kicker: string;
  readonly supportTitle: string;
  readonly supportDescription: string;
  readonly whatsappButtonLabel: string;
  readonly whatsappUrl: string;
}

export default function SupportFooter({
  kicker,
  supportTitle,
  supportDescription,
  whatsappButtonLabel,
  whatsappUrl,
}: SupportFooterProps) {
  return (
    <section
      aria-labelledby="support-whatsapp-heading"
      className="relative w-full min-h-[100dvh] flex flex-col justify-center overflow-hidden border-t border-[#DFD2BD] bg-[#FAF6EE] py-20 px-5 sm:px-8"
    >
      {/* Warm sunlit plaster & linen atmospheric backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/preparacion/cierre-atardecer-santuario.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#FAF6EE]/78" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/65 via-transparent to-[#FAF6EE]/85" />
      </div>

      <div
        data-prep-reveal
        className="relative z-10 mx-auto w-full max-w-3xl text-center flex flex-col items-center"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#8E611E]">
          {kicker}
        </p>

        <h2
          id="support-whatsapp-heading"
          className="mt-4 font-display text-3xl sm:text-5xl text-[#2B180C] font-semibold leading-[1.1]"
        >
          {supportTitle}
        </h2>

        <div
          className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#CDA150] to-transparent"
          aria-hidden="true"
        />

        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4E3524]">
          {supportDescription}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center gap-3 rounded-sm bg-[#2B180C] px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF6EE] shadow-[0_12px_28px_rgba(43,24,12,0.16)] transition-colors duration-200 hover:bg-[#462916]"
        >
          <MessageCircle className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
          <span>{whatsappButtonLabel}</span>
        </a>
      </div>
    </section>
  );
}
