"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface IdentificationKinematicWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function IdentificationKinematicWrapper({
  children,
  className = "",
}: IdentificationKinematicWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>(
        "[data-identification-section]"
      );
      const track = root.querySelector<HTMLElement>(
        "[data-identification-track]"
      );
      const viewport = root.querySelector<HTMLElement>(
        "[data-identification-viewport]"
      );
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-identification-card]",
        root
      );

      if (!section || !track || !cards.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
            reduceMotion: boolean;
          };

          if (reduceMotion) {
            gsap.set([track, ...cards], { clearProps: "all" });
            return;
          }

          if (isDesktop && viewport) {
            const getScrollDistance = () => {
              const trackWidth = track.scrollWidth;
              const viewportWidth = window.innerWidth;
              return Math.max(0, trackWidth - viewportWidth);
            };

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () =>
                  `+=${Math.max(window.innerHeight * 1.45, getScrollDistance())}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            tl.to(track, {
              x: () => -getScrollDistance(),
              ease: "none",
            });
          }

          if (!isDesktop) {
            cards.forEach((card) => {
              gsap.fromTo(
                card,
                { y: 24, opacity: 0.85 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 88%",
                    once: true,
                  },
                }
              );
            });
          }
        }
      );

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

export default IdentificationKinematicWrapper;
