"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface PainBridgeKinematicWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export default function PainBridgeKinematicWrapper({
  children,
  className = "",
}: PainBridgeKinematicWrapperProps) {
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
        const STEP_GAP_SECONDS = 0.28;
        let lastStepTime = -Infinity;
        const revealedElements = new WeakSet<Element>();

        const scheduleFadeIn = (
          el: Element,
          duration: number,
          ease: string
        ) => {
          if (revealedElements.has(el)) return;
          revealedElements.add(el);

          const now = performance.now() / 1000;
          const scheduledAt = Math.max(now, lastStepTime + STEP_GAP_SECONDS);
          const delay = Math.max(0, scheduledAt - now);
          lastStepTime = scheduledAt;

          gsap.to(el, {
            autoAlpha: 1,
            y: 0,
            duration,
            delay,
            ease,
            overwrite: "auto",
            clearProps: "transform",
          });
        };

        const revealNodes = gsap.utils.toArray<HTMLElement>("[data-pain-reveal]", root);
        revealNodes.forEach((node) => {
          gsap.fromTo(
            node,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: node,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        const rows = gsap.utils.toArray<HTMLElement>("[data-pain-row]", root);
        const rowIndexMap = new Map<Element, number>(
          rows.map((row, idx) => [row, idx])
        );

        gsap.set(rows, { autoAlpha: 0, y: 26 });

        const revealBatch = (batch: Element[]) => {
          const ordered = [...batch].sort(
            (a, b) => (rowIndexMap.get(a) ?? 0) - (rowIndexMap.get(b) ?? 0)
          );
          ordered.forEach((row) => scheduleFadeIn(row, 0.8, "power3.out"));
        };

        const batchTriggers = ScrollTrigger.batch(rows, {
          start: "top 86%",
          interval: 0.08,
          once: true,
          onEnter: revealBatch,
          onEnterBack: revealBatch,
        });

        const closingNodes = gsap.utils.toArray<HTMLElement>("[data-pain-closing]", root);
        gsap.set(closingNodes, { autoAlpha: 0, y: 18 });

        const closingTriggers = closingNodes.map((node) =>
          ScrollTrigger.create({
            trigger: node,
            start: "top 92%",
            once: true,
            onEnter: () => scheduleFadeIn(node, 0.7, "power2.out"),
            onEnterBack: () => scheduleFadeIn(node, 0.7, "power2.out"),
          })
        );

        return () => {
          batchTriggers.forEach((trigger) => trigger.kill());
          closingTriggers.forEach((trigger) => trigger.kill());
        };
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
