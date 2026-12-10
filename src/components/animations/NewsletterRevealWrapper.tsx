"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface NewsletterRevealWrapperProps {
  readonly children: React.ReactNode;
}

export default function NewsletterRevealWrapper({
  children,
}: NewsletterRevealWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = gsap.utils.toArray<HTMLElement>(".newsletter-hero-item");
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 14,
            opacity: 0,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        const bulletItems = gsap.utils.toArray<HTMLElement>(".newsletter-bullet-item");
        if (bulletItems.length > 0) {
          gsap.from(bulletItems, {
            y: 12,
            opacity: 0,
            duration: 0.55,
            delay: 0.25,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        }

        const formBlock = containerRef.current?.querySelector(".newsletter-form-block");
        if (formBlock) {
          gsap.from(formBlock, {
            y: 14,
            opacity: 0,
            duration: 0.6,
            delay: 0.35,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full">
      {children}
    </div>
  );
}
