"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface CircleTourScrollWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export default function CircleTourScrollWrapper({
  children,
  className = "",
}: CircleTourScrollWrapperProps) {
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
        const runway = root.querySelector<HTMLElement>("[data-circle-runway]");
        const steps = gsap.utils.toArray<HTMLElement>("[data-circle-step]", root);
        const screens = gsap.utils.toArray<HTMLElement>("[data-circle-screen]", root);

        if (!runway || !steps.length || !screens.length) return;

        const total = Math.min(steps.length, screens.length);
        let activeIndex = 0;

        // Estado inicial determinista: solo el paso 0 y la pantalla 0 son visibles
        steps.forEach((step, idx) => {
          gsap.set(step, {
            autoAlpha: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 16,
            pointerEvents: idx === 0 ? "auto" : "none",
          });
        });

        screens.forEach((screen, idx) => {
          gsap.set(screen, {
            opacity: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 16,
            scale: idx === 0 ? 1 : 0.985,
            zIndex: idx === 0 ? 2 : 1,
          });
        });

        const activateStep = (nextIndex: number, direction: 1 | -1) => {
          if (nextIndex === activeIndex || !screens[nextIndex] || !steps[nextIndex]) {
            return;
          }

          const prevIndex = activeIndex;
          activeIndex = nextIndex;

          const duration = prefersReducedMotion ? 0 : 0.45;
          const enterOffset = prefersReducedMotion ? 0 : direction > 0 ? 16 : -16;
          const exitOffset = prefersReducedMotion ? 0 : direction > 0 ? -12 : 12;

          // Salida completa del párrafo previo (desaparece, no queda tenue)
          const prevStep = steps[prevIndex];
          if (prevStep) {
            gsap.to(prevStep, {
              autoAlpha: 0,
              y: exitOffset,
              pointerEvents: "none",
              duration: duration * 0.75,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          // Entrada del único párrafo correspondiente a la imagen activa
          const nextStep = steps[nextIndex];
          gsap.fromTo(
            nextStep,
            {
              autoAlpha: 0,
              y: enterOffset,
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

          // Salida de la pantalla previa dentro del celular fijo
          const prevScreen = screens[prevIndex];
          if (prevScreen) {
            gsap.to(prevScreen, {
              opacity: 0,
              y: exitOffset,
              scale: 0.985,
              zIndex: 1,
              duration: duration * 0.85,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          // Entrada de la pantalla activa dentro del celular fijo
          const nextScreen = screens[nextIndex];
          gsap.fromTo(
            nextScreen,
            {
              opacity: 0,
              y: enterOffset,
              scale: 0.985,
              zIndex: 2,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              zIndex: 2,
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
              activateStep(nextIndex, nextIndex > activeIndex ? 1 : -1);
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
