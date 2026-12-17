import Image from "next/image";
import type { AuthorAuthorityContent } from "@/config/pages/lecturas-v2.config";

export interface AuthorAuthorityBioProps {
  readonly content: AuthorAuthorityContent;
}

export default function AuthorAuthorityBio({
  content,
}: AuthorAuthorityBioProps) {
  return (
    <section
      aria-labelledby="lecturas-v2-author-heading"
      className="w-full bg-[#FBF9F5] text-[#2D2D2D] border-b border-[#E8E4DD]"
    >
      <div className="container-editorial py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait column */}
          <div data-v2-reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none overflow-hidden rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] p-2.5 shadow-[0_12px_34px_rgba(45,45,45,0.05)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F3EFE8]">
                <Image
                  src={content.portraitSrc}
                  alt={content.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Bio column */}
          <div data-v2-reveal className="lg:col-span-7">
            <h2
              id="lecturas-v2-author-heading"
              className="font-display text-[2rem] sm:text-[2.45rem] lg:text-[2.7rem] leading-[1.15] tracking-[-0.015em] text-[#2D2D2D] font-medium"
            >
              {content.sectionTitle}
            </h2>

            <div
              className="mt-5 h-px w-14 bg-[#D4AF37]"
              aria-hidden="true"
            />

            <div className="mt-6">
              <h3 className="font-display text-2xl sm:text-[1.85rem] leading-snug text-[#2D2D2D] font-medium">
                {content.name}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#556453]">
                {content.role}
              </p>
            </div>

            <p className="mt-6 text-[15px] sm:text-base lg:text-[17px] leading-[1.8] text-[#2D2D2D]/82 font-light max-w-[58ch]">
              {content.bioText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
