import Image from "next/image";
import { Gift, MessageCircle } from "lucide-react";
import { lecturasConfig } from "@/config/pages/lecturas.config";

export default function LecturasGiftAndFounderSection() {
  const { giftCardSection, founderSection } = lecturasConfig;

  return (
    <>
      {/* Gift Card — serene editorial band */}
      <section
        id="gift-card"
        className="w-full bg-white py-16 md:py-20 border-b border-[#E8E4DD]"
      >
        <div className="container-editorial">
          <div className="mx-auto max-w-4xl rounded-lg border border-[#CE8B34]/40 bg-[#FBF9F5] p-8 sm:p-10 md:p-12 text-center">
            <span className="type-label text-[#946533] tracking-[0.2em] inline-flex items-center gap-2">
              <Gift className="w-3.5 h-3.5 text-[#CE8B34]" aria-hidden="true" />
              {giftCardSection.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#331E45]">
              {giftCardSection.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#4A3F44] font-light">
              {giftCardSection.description}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm text-[#735D8B]">
              {giftCardSection.optionsSummary}
            </p>
            <div className="mt-7">
              <a
                href={giftCardSection.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#C26D53] px-6 py-3 text-sm font-medium text-[#C26D53] transition-colors duration-200 hover:bg-[#C26D53] hover:text-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {giftCardSection.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tamara Ciriza bio */}
      <section
        id="tamara"
        className="w-full bg-[#FBF9F5] py-20 md:py-24 border-b border-[#E8E4DD]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-none overflow-hidden rounded-lg border border-[#E8E4DD] bg-[#F3F0EA]">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={founderSection.portraitSrc}
                    alt={founderSection.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="type-label text-[#946533] tracking-[0.2em]">
                {founderSection.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-[#331E45]">
                {founderSection.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#735D8B]">
                {founderSection.role}
              </p>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A3F44] font-light">
                {founderSection.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <blockquote className="mt-7 border-l-2 border-[#CE8B34] pl-5 font-display text-xl sm:text-2xl italic leading-relaxed text-[#331E45]">
                “{founderSection.quote}”
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
