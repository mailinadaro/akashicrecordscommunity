"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface PreparacionRevealWrapperProps {
  readonly children: React.ReactNode;
}

/**
 * Editorial scroll choreography for `/tu-espacio-de-preparacion`.
 * Targets `[data-prep-hero]` and `[data-prep-reveal]` while keeping
 * wrapped sections pure Server Components where possible.
 */
export default function PreparacionRevealWrapper({
  children,
}: PreparacionRevealWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroEls = gsap.utils.toArray<HTMLElement>(
          "[data-prep-hero]",
          root
        );
        if (heroEls.length > 0) {
          gsap.fromTo(
            heroEls,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "power2.out",
              clearProps: "transform",
            }
          );
        }

        const revealBlocks = gsap.utils.toArray<HTMLElement>(
          "[data-prep-reveal]",
          root
        );
        revealBlocks.forEach((block) => {
          gsap.fromTo(
            block,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 85%",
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
