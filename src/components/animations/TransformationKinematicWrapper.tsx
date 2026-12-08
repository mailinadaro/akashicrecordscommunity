"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface TransformationKinematicWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function TransformationKinematicWrapper({
  children,
  className = "",
}: TransformationKinematicWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const header = root.querySelector<HTMLElement>("[data-diptych-header]");
        const cardBefore = root.querySelector<HTMLElement>("[data-diptych-before]");
        const cardAfter = root.querySelector<HTMLElement>("[data-diptych-after]");

        if (header) {
          gsap.fromTo(
            header,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: header,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        const cards = [cardBefore, cardAfter].filter(
          (node): node is HTMLElement => Boolean(node)
        );

        if (cards.length) {
          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 26 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.16,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: cards[0],
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`w-full relative ${className}`}>
      {children}
    </div>
  );
}

export default TransformationKinematicWrapper;
