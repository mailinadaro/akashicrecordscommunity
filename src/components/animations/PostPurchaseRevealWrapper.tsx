"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PostPurchaseRevealWrapperProps {
  readonly children: React.ReactNode;
}

export default function PostPurchaseRevealWrapper({
  children,
}: PostPurchaseRevealWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = gsap.utils.toArray<HTMLElement>(".pp-hero-item");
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

        const revealBlocks = gsap.utils.toArray<HTMLElement>(".pp-reveal");
        revealBlocks.forEach((block) => {
          gsap.from(block, {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: block,
              start: "top 95%",
              once: true,
            },
          });
        });

        const milestoneGrid =
          containerRef.current?.querySelector(".pp-milestones-grid");
        const milestoneCards = gsap.utils.toArray<HTMLElement>(".pp-milestone");
        if (milestoneGrid && milestoneCards.length > 0) {
          gsap.from(milestoneCards, {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: milestoneGrid,
              start: "top 94%",
              once: true,
            },
          });
        }

        ScrollTrigger.refresh();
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
