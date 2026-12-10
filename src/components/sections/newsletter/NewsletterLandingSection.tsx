import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Compass, Sparkles, Users } from "lucide-react";
import {
  newsletterConfig,
  type NewsletterBulletIcon,
} from "@/config/pages/newsletter.config";
import NewsletterVideoPlayer from "@/components/sections/newsletter/NewsletterVideoPlayer";
import KitNewsletterForm from "@/components/forms/KitNewsletterForm";

function BulletIcon({ icon }: { readonly icon: NewsletterBulletIcon }) {
  const iconProps = {
    className: "w-5 h-5 text-gold-300",
    strokeWidth: 1.6,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "calendar":
      return <Calendar {...iconProps} />;
    case "sparkles":
      return <Sparkles {...iconProps} />;
    case "compass":
      return <Compass {...iconProps} />;
    case "users":
      return <Users {...iconProps} />;
  }
}

export default function NewsletterLandingSection() {
  const { hero, video, bullets, form } = newsletterConfig;

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative w-full min-h-[100dvh] bg-plum-950 text-white overflow-x-clip"
    >
      {/* Luz ambiental sobria de marca (plum profundo + resplandor dorado tenue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(206,139,52,0.14)_0%,rgba(115,93,139,0.16)_38%,rgba(51,30,69,0)_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#241333] via-transparent to-transparent"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 lg:pt-12 pb-20 sm:pb-24 flex flex-col items-center">
        {/* 1. Identidad de marca sobria en cabecera */}
        <div className="newsletter-hero-item mb-7 sm:mb-9">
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
              sizes="(max-width: 640px) 180px, 230px"
              className="h-9 sm:h-11 w-auto object-contain brightness-110"
            />
          </Link>
        </div>

        {/* 2. Bloque de apertura editorial (inspirado en eloisawolf.com/newsletter) */}
        <header className="w-full max-w-3xl flex flex-col items-center text-center">
          <p className="newsletter-hero-item type-label text-gold-300 mb-2.5">
            {hero.kicker}
          </p>

          <h1
            id="newsletter-heading"
            className="newsletter-hero-item font-display italic font-normal text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.12] tracking-[-0.02em] text-white pb-1 mb-4 sm:mb-5"
          >
            {hero.title}
          </h1>

          <p className="newsletter-hero-item font-display text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.24] text-[#FAF4EB] max-w-2xl [text-wrap:balance] mb-3.5 pb-1">
            {hero.leadPrefix}
            <em className="italic text-gold-200">{hero.leadEmphasis}</em>
          </p>

          <p className="newsletter-hero-item font-body text-base sm:text-lg font-medium text-white/95 max-w-2xl [text-wrap:balance] leading-relaxed mb-2.5">
            {hero.socialProof}
          </p>

          <p className="newsletter-hero-item font-body text-sm sm:text-base font-light text-[#DDD3E8] max-w-[60ch] leading-relaxed">
            {hero.introParagraph}
          </p>
        </header>

        {/* 3. Video horizontal protagonista 16:9 */}
        <div className="newsletter-hero-item w-full max-w-4xl mt-8 sm:mt-10">
          <NewsletterVideoPlayer
            videoSrc={video.src}
            posterSrc={video.posterSrc}
            title={video.title}
          />
        </div>

        {/* 4. Cuatro beneficios clave (grilla 2x2 desktop, 1 columna mobile) */}
        <div className="newsletter-bullets-grid w-full max-w-4xl mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {bullets.map((item) => (
            <div
              key={item.id}
              className="newsletter-bullet-item flex items-start gap-4 text-left border-t border-gold-400/20 pt-5"
            >
              <div className="w-11 h-11 rounded-full bg-gold-500/12 border border-gold-400/30 flex items-center justify-center shrink-0 mt-0.5">
                <BulletIcon icon={item.icon} />
              </div>
              <p className="font-body text-sm sm:text-[15px] text-white/85 leading-relaxed">
                <strong className="font-semibold text-white">
                  {item.highlight}
                </strong>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 5. Formulario conectado a Kit (Nombre, Email, WhatsApp) */}
        <div
          id="unirme"
          className="newsletter-form-block w-full max-w-xl mt-14 sm:mt-16 rounded-2xl border border-gold-400/30 bg-white/[0.04] p-6 sm:p-8 shadow-[0_20px_60px_rgba(12,4,20,0.45)] backdrop-blur-md"
        >
          <div className="text-center mb-6">
            <h2 className="font-display italic font-normal text-2xl sm:text-3xl text-white leading-[1.18] pb-1">
              {form.heading}
            </h2>
          </div>

          <KitNewsletterForm />
        </div>
      </div>
    </section>
  );
}
