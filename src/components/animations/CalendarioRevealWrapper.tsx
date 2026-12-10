"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CalendarioRevealWrapperProps {
  readonly children: React.ReactNode;
}

export default function CalendarioRevealWrapper({
  children,
}: CalendarioRevealWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = gsap.utils.toArray<HTMLElement>(".cal-hero-item");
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

        const revealBlocks = gsap.utils.toArray<HTMLElement>(".cal-reveal");
        revealBlocks.forEach((block) => {
          gsap.from(block, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: block,
              start: "top 86%",
              once: true,
            },
          });
        });

        const gridContainer = containerRef.current?.querySelector(".cal-grid");
        const cards = gsap.utils.toArray<HTMLElement>(".cal-card");
        if (gridContainer && cards.length > 0) {
          gsap.from(cards, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.09,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: gridContainer,
              start: "top 85%",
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
