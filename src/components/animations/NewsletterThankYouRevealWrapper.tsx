"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface NewsletterThankYouRevealWrapperProps {
  readonly children: React.ReactNode;
}

export default function NewsletterThankYouRevealWrapper({
  children,
}: NewsletterThankYouRevealWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = gsap.utils.toArray<HTMLElement>(
          ".ty-newsletter-hero-item"
        );
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        const revealBlocks = gsap.utils.toArray<HTMLElement>(
          ".ty-newsletter-reveal"
        );
        revealBlocks.forEach((block) => {
          gsap.from(block, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: block,
              start: "top 86%",
              once: true,
            },
          });
        });

        const bentoGrid = containerRef.current?.querySelector(
          ".ty-newsletter-bento"
        );
        const bentoCards = gsap.utils.toArray<HTMLElement>(
          ".ty-newsletter-bento-card"
        );
        if (bentoGrid && bentoCards.length > 0) {
          gsap.from(bentoCards, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: bentoGrid,
              start: "top 84%",
              once: true,
            },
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
