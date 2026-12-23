
import Image from "next/image";
import Link from "next/link";
import CTARevealWrapper from "@/components/animations/CTARevealWrapper";
import { Button } from "@/components/ui/atoms/button";
import RichText from "@/components/ui/atoms/RichText";
import { siteConfig } from "@/config/site.config";
import { iniciacionConfig } from "@/config/pages/iniciacion.config";
import { SCHEDULE_CONFIG } from "@/config/schedule.config";

export interface FinalCTAProps {
  title?: string;
  subtitle?: string;
  paragraphs?: readonly string[];
  closingLine?: string;
  tagline?: string;
  buttonLabel?: string;
  buttonHref?: string;
  secondaryButtonLabel?: string;
  secondaryButtonHref?: string;
  bgImage?: string;
  textTone?: "gold" | "clean-white";
  className?: string;
}

export default function FinalCTA({
  title = "El camino de regreso a tu alma comienza aquí",
  subtitle = "Si sientes el llamado, no lo dudes. Cuando atiendes a tu voz interior y a tu ser, las respuestas son siempre luminosas.",
  paragraphs,
  closingLine,
  tagline = `Iniciación Akáshica · ${SCHEDULE_CONFIG.initiation.editionLabel}`,
  buttonLabel = "Inscribirme a la Iniciación",
  buttonHref = iniciacionConfig.checkout.standaloneUrl,
  secondaryButtonLabel = "Consultar por WhatsApp",
  secondaryButtonHref = siteConfig.contact.whatsapp,
  bgImage = "/comunidad/0H6A9602.jpg",
  textTone = "gold",
  className = "",
}: FinalCTAProps) {
  const isCleanWhite = textTone === "clean-white";
  const isPrimaryInternal = buttonHref.startsWith("#") || buttonHref.startsWith("/");
  const isSecondaryInternal =
    secondaryButtonHref.startsWith("#") || secondaryButtonHref.startsWith("/");

  const BackgroundNode = bgImage ? (
    <Image
      src={bgImage}
      alt={title}
      fill
      sizes="100vw"
      className="object-cover object-center"
      priority={false}
    />
  ) : (
    <div className="absolute inset-0 bg-radial-[at_50%_50%] from-plum-600/30 via-plum-950 to-plum-950" />
  );

  return (
    <CTARevealWrapper bgImageNode={BackgroundNode} className={className}>
      {tagline && (
        <span
          data-cta-reveal
          className={`type-label tracking-[0.16em] sm:tracking-[0.24em] mb-6 inline-block max-w-full text-center px-4 sm:px-5 py-2 rounded-full backdrop-blur-xs shadow-md select-none ${
            isCleanWhite
              ? "text-white bg-plum-950/65 border border-white/35"
              : "text-gold-300 bg-plum-950/70 border border-gold-400/40"
          }`}
        >
          {tagline}
        </span>
      )}
      <h2
        data-cta-reveal
        className={`type-h2 lg:text-5xl drop-shadow-md max-w-3xl ${
          isCleanWhite ? "text-white" : "text-gold-200"
        }`}
      >
        {title}
      </h2>

      {paragraphs && paragraphs.length > 0 ? (
        <div
          data-cta-reveal
          className={`mt-6 max-w-[52ch] space-y-4 type-lead drop-shadow-sm ${
            isCleanWhite ? "text-[#F5EFE6]" : "text-gold-200/90"
          }`}
        >
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} strongClassName="font-semibold text-white" />
            </p>
          ))}
        </div>
      ) : subtitle ? (
        <p
          data-cta-reveal
          className={`mt-6 max-w-[52ch] type-lead drop-shadow-sm ${
            isCleanWhite ? "text-[#F5EFE6]" : "text-gold-200/85"
          }`}
        >
          <RichText text={subtitle} strongClassName="font-semibold text-white" />
        </p>
      ) : null}

      {closingLine && (
        <p
          data-cta-reveal
          className="mt-6 font-display italic text-xl sm:text-2xl text-white tracking-tight drop-shadow-sm"
        >
          {closingLine}
        </p>
      )}

      <div data-cta-reveal className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full max-w-sm sm:max-w-none sm:w-auto">
        {buttonLabel && buttonHref && (
          <Link
            href={buttonHref}
            target={isPrimaryInternal ? undefined : "_blank"}
            rel={isPrimaryInternal ? undefined : "noopener noreferrer"}
            tabIndex={-1}
            className="w-full sm:w-auto"
          >
            <Button
              variant="gold"
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 whitespace-normal text-center leading-snug cursor-pointer hover:scale-102 gap-2"
            >
              <span>{buttonLabel}</span>
              <span aria-hidden="true">→</span>
            </Button>
          </Link>
        )}

        {secondaryButtonLabel && secondaryButtonHref && (
          <Link
            href={secondaryButtonHref}
            target={isSecondaryInternal ? undefined : "_blank"}
            rel={isSecondaryInternal ? undefined : "noopener noreferrer"}
            tabIndex={-1}
            className="w-full sm:w-auto"
          >
            <Button
              variant="outline-gold"
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 whitespace-normal text-center leading-snug cursor-pointer hover:scale-102"
            >
              <span>{secondaryButtonLabel}</span>
            </Button>
          </Link>
        )}
      </div>
    </CTARevealWrapper>
  );
}
