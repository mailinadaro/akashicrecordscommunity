"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface LecturasV2RevealWrapperProps {
  readonly children: React.ReactNode;
}

/**
 * Restrained editorial scroll choreography for `/lecturas-v2`.
 * Operates exclusively via selector contracts (`[data-v2-hero]`,
 * `[data-v2-reveal]`, `[data-v2-stagger-group]`) while keeping all
 * wrapped sections pure Server Components.
 */
export default function LecturasV2RevealWrapper({
  children,
}: LecturasV2RevealWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroEls = gsap.utils.toArray<HTMLElement>("[data-v2-hero]", root);
        if (heroEls.length > 0) {
          gsap.fromTo(
            heroEls,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform",
            }
          );
        }

        const revealBlocks = gsap.utils.toArray<HTMLElement>(
          "[data-v2-reveal]",
          root
        );
        revealBlocks.forEach((block) => {
          gsap.fromTo(
            block,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 88%",
                toggleActions: "play none none none",
                once: true,
              },
            }
          );
        });

        const staggerGroups = gsap.utils.toArray<HTMLElement>(
          "[data-v2-stagger-group]",
          root
        );
        staggerGroups.forEach((group) => {
          const items = gsap.utils.toArray<HTMLElement>(
            "[data-v2-stagger-item]",
            group
          );
          if (items.length === 0) return;

          gsap.fromTo(
            items,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.09,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                toggleActions: "play none none none",
                once: true,
              },
            }
          );
        });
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
