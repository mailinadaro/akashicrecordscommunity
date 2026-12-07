"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface FounderScrollWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export default function FounderScrollWrapper({
  children,
  className = "",
}: FounderScrollWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const runway = root.querySelector<HTMLElement>("[data-founder-runway]");
        const acts = gsap.utils.toArray<HTMLElement>("[data-founder-act]", root);

        if (!runway || !acts.length) return;

        const total = acts.length;
        let activeIndex = 0;

        // Estado inicial determinista: solo el Acto 0 (Mi recorrido) es visible
        acts.forEach((act, idx) => {
          gsap.set(act, {
            autoAlpha: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 18,
            pointerEvents: idx === 0 ? "auto" : "none",
          });
        });

        const activateAct = (nextIndex: number, direction: 1 | -1) => {
          if (nextIndex === activeIndex || !acts[nextIndex]) return;

          const prevIndex = activeIndex;
          activeIndex = nextIndex;

          const duration = prefersReducedMotion ? 0 : 0.5;
          const enterY = prefersReducedMotion ? 0 : direction > 0 ? 18 : -18;
          const exitY = prefersReducedMotion ? 0 : direction > 0 ? -12 : 12;

          const prevAct = acts[prevIndex];
          if (prevAct) {
            gsap.to(prevAct, {
              autoAlpha: 0,
              y: exitY,
              pointerEvents: "none",
              duration: duration * 0.7,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          const nextAct = acts[nextIndex];
          gsap.fromTo(
            nextAct,
            {
              autoAlpha: 0,
              y: enterY,
              pointerEvents: "none",
            },
            {
              autoAlpha: 1,
              y: 0,
              pointerEvents: "auto",
              duration,
              ease: "power3.out",
              overwrite: "auto",
            }
          );
        };

        ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIndex = Math.min(total - 1, Math.floor(self.progress * total));
            if (nextIndex !== activeIndex) {
              activateAct(nextIndex, nextIndex > activeIndex ? 1 : -1);
            }
          },
        });

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      {children}
    </div>
  );
}
