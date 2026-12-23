import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  Mail,
  Sparkles,
  Sunrise,
  Users,
} from "lucide-react";
import {
  newsletterConfig,
  type MembershipBenefitIcon,
  type MembershipEvergreenBenefit,
} from "@/config/pages/newsletter.config";
import { siteConfig } from "@/config/site.config";
import RichText from "@/components/ui/atoms/RichText";

export interface NewsletterThankYouProps {
  readonly subscriberName?: string;
  readonly subscriberEmail?: string;
}

function BenefitIcon({ icon }: { readonly icon: MembershipBenefitIcon }) {
  const iconProps = {
    className: "w-5 h-5 text-gold-300",
    strokeWidth: 1.6,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "compass":
      return <Compass {...iconProps} />;
    case "sunrise":
      return <Sunrise {...iconProps} />;
    case "book":
      return <BookOpen {...iconProps} />;
    case "users":
      return <Users {...iconProps} />;
    case "sparkles":
      return <Sparkles {...iconProps} />;
    case "layers":
      return <Layers {...iconProps} />;
  }
}

function getBentoSpanClass(index: number): string {
  switch (index) {
    case 0:
      return "md:col-span-2 lg:col-span-7";
    case 1:
      return "lg:col-span-5";
    case 2:
      return "lg:col-span-5";
    case 3:
      return "md:col-span-2 lg:col-span-7";
    case 4:
      return "lg:col-span-6";
    default:
      return "lg:col-span-6";
  }
}

function getSurfaceClass(variant: MembershipEvergreenBenefit["surfaceVariant"]): string {
  switch (variant) {
    case "media":
      return "border border-gold-400/25 bg-[#281539]/90";
    case "tinted":
      return "border border-gold-400/30 bg-gradient-to-br from-gold-500/[0.11] via-[#3c2452]/90 to-[#251335]";
    case "subtle":
      return "border border-gold-400/20 bg-white/[0.035]";
  }
}

function sanitizeDisplayName(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (!trimmed) return undefined;
  return trimmed.slice(0, 48);
}

function sanitizeDisplayEmail(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || !trimmed.includes("@")) return undefined;
  return trimmed.slice(0, 120);
}

export default function NewsletterThankYou({
  subscriberName,
  subscriberEmail,
}: NewsletterThankYouProps) {
  const { confirmation, membershipBridge, benefitsSection, closingBridge } =
    newsletterConfig.thankYou;

  const cleanName = sanitizeDisplayName(subscriberName);
  const cleanEmail = sanitizeDisplayEmail(subscriberEmail);

  const heroTitle = cleanName
    ? `${confirmation.personalizedTitlePrefix} ${cleanName}`
    : confirmation.fallbackTitle;

  return (
    <div className="relative w-full min-h-[100dvh] bg-plum-950 text-white overflow-x-clip">
      {/* Iluminación ambiental consistente con el universo del newsletter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(206,139,52,0.14)_0%,rgba(115,93,139,0.16)_38%,rgba(51,30,69,0)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#241333] via-transparent to-transparent"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 lg:pt-12 pb-20 sm:pb-24">
        {/* Cabecera mínima de marca */}
        <div className="ty-newsletter-hero-item mb-8 sm:mb-10 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Ir al inicio de Akashic Records Community"
            className="inline-block transition-opacity duration-200 hover:opacity-85"
          >
            <Image
              src="/logos/logo1-trimmed.png"
              alt="Akashic Records Community"
              width={361}
              height={57}
              priority
              sizes="(max-width: 640px) 170px, 220px"
              className="h-8 sm:h-10 w-auto object-contain brightness-110"
            />
          </Link>
        </div>

        {/* SECCIÓN 1: Confirmación en split asimétrico */}
        <section
          aria-labelledby="newsletter-thank-you-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="ty-newsletter-hero-item inline-flex items-center gap-2 type-label text-gold-300 mb-3">
              <CheckCircle2
                className="w-4 h-4 text-gold-300 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>{confirmation.eyebrow}</span>
            </p>

            <h1
              id="newsletter-thank-you-heading"
              className="ty-newsletter-hero-item font-display italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.12] tracking-[-0.02em] text-white pb-1 mb-4"
            >
              {heroTitle}
            </h1>

            <p className="ty-newsletter-hero-item font-body text-base sm:text-lg font-light text-[#ECE3F4] leading-relaxed max-w-[54ch]">
              {confirmation.subtitle}
            </p>

            {/* Confirmación práctica de bandeja de entrada */}
            <div className="ty-newsletter-hero-item w-full max-w-xl mt-7 rounded-2xl border border-gold-400/25 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0">
                  <Mail
                    className="w-4 h-4 text-gold-300"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
                <h2 className="font-body text-sm sm:text-[15px] font-semibold text-white">
                  {confirmation.inboxHeading}
                </h2>
              </div>

              {cleanEmail && (
                <p className="font-body text-xs sm:text-sm text-gold-200 leading-relaxed mb-3">
                  {confirmation.inboxEmailPrefix}{" "}
                  <strong className="font-semibold text-white break-all">
                    {cleanEmail}
                  </strong>
                  .
                </p>
              )}

              <ul className="space-y-2.5">
                {confirmation.inboxSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 font-body text-xs sm:text-sm font-light text-[#E1D7EC] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-gold-300 shrink-0 mt-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 pt-3.5 border-t border-gold-400/15 font-body text-xs text-plum-200">
                Nuestro remitente oficial:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-gold-200 hover:text-white underline underline-offset-4 decoration-gold-400/45 transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="ty-newsletter-hero-item lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto lg:max-w-none overflow-hidden rounded-2xl border border-gold-400/25 bg-[#241333] shadow-[0_24px_60px_rgba(12,4,20,0.5)]">
              <Image
                src={confirmation.heroImageSrc}
                alt={confirmation.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: Presentación evergreen de la membresía Alma Presente */}
        <section
          id="alma-presente"
          aria-labelledby="alma-presente-bridge-heading"
          className="ty-newsletter-reveal mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-gold-400/20"
        >
          <div className="max-w-3xl flex flex-col items-start text-left">
            <Image
              src={membershipBridge.logoSrc}
              alt={membershipBridge.logoAlt}
              width={membershipBridge.logoWidth}
              height={membershipBridge.logoHeight}
              sizes="(max-width: 640px) 160px, 210px"
              className="h-14 sm:h-16 w-auto object-contain brightness-110 mb-5"
            />

            <h2
              id="alma-presente-bridge-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.14] tracking-[-0.02em] text-white pb-1 mb-4"
            >
              {membershipBridge.heading}
            </h2>

            <p className="font-body text-base sm:text-lg font-light text-[#ECE3F4] leading-relaxed max-w-[64ch] mb-3">
              <RichText
                text={membershipBridge.intro}
                strongClassName="font-semibold text-white"
              />
            </p>

            <p className="font-body text-sm sm:text-base font-light text-plum-200 leading-relaxed max-w-[64ch]">
              {membershipBridge.evergreenNote}
            </p>
          </div>

          <div className="mt-9 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden rounded-2xl border border-gold-400/20 bg-[#241333]">
              <Image
                src={membershipBridge.gallery.communityImageSrc}
                alt={membershipBridge.gallery.communityImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-full overflow-hidden rounded-2xl border border-gold-400/20 bg-[#241333]">
              <Image
                src={membershipBridge.gallery.secondaryImageSrc}
                alt={membershipBridge.gallery.secondaryImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: Beneficios permanentes de la membresía (Bento asimétrico de 6 celdas) */}
        <section
          aria-labelledby="membership-benefits-heading"
          className="mt-20 sm:mt-24"
        >
          <div className="ty-newsletter-reveal max-w-3xl flex flex-col items-start text-left">
            <h2
              id="membership-benefits-heading"
              className="font-display italic font-normal text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] tracking-[-0.02em] text-white pb-1 mb-3.5"
            >
              {benefitsSection.heading}
            </h2>

            <p className="font-body text-base font-light text-[#E1D7EC] leading-relaxed max-w-[60ch]">
              {benefitsSection.intro}
            </p>
          </div>

          <div className="ty-newsletter-bento mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {benefitsSection.items.map((item, index) => {
              const spanClass = getBentoSpanClass(index);
              const surfaceClass = getSurfaceClass(item.surfaceVariant);
              const isMediaCard =
                item.surfaceVariant === "media" && Boolean(item.imageSrc);
              const reverseMediaOrder = index === 3;

              if (isMediaCard && item.imageSrc && item.imageAlt) {
                return (
                  <article
                    key={item.id}
                    className={`ty-newsletter-bento-card ${spanClass} ${surfaceClass} rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12`}
                  >
                    <div
                      className={`sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 ${
                        reverseMediaOrder ? "sm:order-2" : "sm:order-1"
                      }`}
                    >
                      <div className="w-11 h-11 rounded-full bg-gold-500/12 border border-gold-400/30 flex items-center justify-center shrink-0">
                        <BenefitIcon icon={item.icon} />
                      </div>
                      <div>
                        <h3 className="font-display italic font-normal text-2xl sm:text-[1.65rem] leading-[1.18] text-white pb-1 mb-2">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm sm:text-[15px] font-light text-[#E4DAEE] leading-relaxed">
                          <RichText
                            text={item.summary}
                            strongClassName="font-semibold text-white"
                          />
                        </p>
                      </div>
                    </div>

                    <div
                      className={`sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[230px] ${
                        reverseMediaOrder ? "sm:order-1" : "sm:order-2"
                      }`}
                    >
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 300px"
                        style={
                          item.imagePosition
                            ? { objectPosition: item.imagePosition }
                            : undefined
                        }
                        className="object-cover"
                      />
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={item.id}
                  className={`ty-newsletter-bento-card ${spanClass} ${surfaceClass} rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5`}
                >
                  <div className="w-11 h-11 rounded-full bg-gold-500/12 border border-gold-400/30 flex items-center justify-center shrink-0">
                    <BenefitIcon icon={item.icon} />
                  </div>

                  <div>
                    <h3 className="font-display italic font-normal text-2xl sm:text-[1.65rem] leading-[1.18] text-white pb-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm sm:text-[15px] font-light text-[#E4DAEE] leading-relaxed">
                      <RichText
                        text={item.summary}
                        strongClassName="font-semibold text-white"
                      />
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN 4: Cierre editorial e invitación directa a Alma Presente */}
        <section
          aria-labelledby="membership-cta-heading"
          className="ty-newsletter-reveal mt-20 sm:mt-24"
        >
          <div className="rounded-2xl border border-gold-400/30 bg-gradient-to-b from-white/[0.05] to-[#251335]/95 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-center shadow-[0_24px_70px_rgba(12,4,20,0.45)]">
            <blockquote
              id="membership-cta-heading"
              className="font-display italic font-normal text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.24] text-[#FAF4EB] max-w-3xl mx-auto pb-1"
            >
              “{closingBridge.quote}”
            </blockquote>

            <p className="mt-4 font-body text-xs sm:text-sm font-medium text-gold-200">
              {closingBridge.quoteAuthor}, {closingBridge.quoteRole}
            </p>

            <p className="mt-6 font-body text-sm sm:text-base font-light text-[#DDD3E8] leading-relaxed max-w-[58ch] mx-auto">
              {closingBridge.modalityNote}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={closingBridge.ctaHref}
                className="group inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover px-7 sm:px-8 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-text-on-gold shadow-lg shadow-black/30 transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                <span>{closingBridge.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={closingBridge.secondaryHref}
                className="inline-flex items-center justify-center h-12 sm:h-[52px] rounded-xl border border-gold-400/35 hover:border-gold-300 px-6 font-body text-xs sm:text-sm font-medium text-gold-200 hover:text-white transition-colors duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                {closingBridge.secondaryLabel}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
