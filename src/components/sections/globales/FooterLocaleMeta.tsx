"use client";

import { usePathname } from "next/navigation";

export interface FooterLocaleMetaProps {
  readonly email: string;
  readonly emailHref: string;
}

export default function FooterLocaleMeta({
  email,
  emailHref,
}: FooterLocaleMetaProps) {
  const pathname = usePathname();
  const isEnglishRoute = pathname?.startsWith("/your-preparation-space");

  return (
    <>
      <p className="font-sans text-xs sm:text-sm text-gold-200/80 tracking-wide font-light">
        {isEnglishRoute
          ? "Akashic Record Community © 2027 All rights reserved"
          : "Akashic Record Community @ 2027 Todos los derechos reservados"}
      </p>

      <div className="font-sans text-xs text-gold-300/80 tracking-wide flex flex-wrap items-center justify-center gap-x-1">
        <span className="font-medium text-gold-400">
          {isEnglishRoute ? "Support:" : "Soporte:"}
        </span>
        <a
          href={emailHref}
          className="inline-flex items-center min-h-[44px] px-1.5 py-2 hover:text-gold-100 underline underline-offset-4 decoration-gold-400/40 hover:decoration-gold-300 transition-colors break-all sm:break-normal"
        >
          {email}
        </a>
      </div>
    </>
  );
}
