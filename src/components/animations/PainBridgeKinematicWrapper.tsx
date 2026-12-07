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

      const mm = gsap.matchMedia();

      // Revelado suave de apertura y cierre (solo si no hay reduced motion)
      if (!prefersReducedMotion) {
        const revealNodes = gsap.utils.toArray<HTMLElement>("[data-pain-reveal]", root);
        revealNodes.forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: {
                trigger: node,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      }

      // Escenario sticky 100dvh con crossfade 1-a-1 en desktop (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        const runway = root.querySelector<HTMLElement>("[data-pain-runway]");
        const photos = gsap.utils.toArray<HTMLElement>("[data-pain-photo]", root);
        const photoImgs = gsap.utils.toArray<HTMLElement>("[data-pain-photo-img]", root);
        const copies = gsap.utils.toArray<HTMLElement>("[data-pain-copy]", root);
        const dividers = gsap.utils.toArray<HTMLElement>("[data-pain-divider]", root);
        const progressBar = root.querySelector<HTMLElement>("[data-pain-progress-bar]");

        if (!runway || !photos.length || !copies.length) return;

        const total = Math.min(photos.length, copies.length);
        let activeIndex = 0;

        // Estado inicial determinista: solo la escena 0 es visible
        photos.forEach((photo, idx) => {
          gsap.set(photo, {
            opacity: idx === 0 ? 1 : 0,
            zIndex: idx === 0 ? 2 : 1,
          });
        });

        photoImgs.forEach((img, idx) => {
          gsap.set(img, {
            scale: idx === 0 ? 1 : 1.05,
          });
        });

        copies.forEach((copy, idx) => {
          gsap.set(copy, {
            autoAlpha: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 18,
            pointerEvents: idx === 0 ? "auto" : "none",
          });
        });

        dividers.forEach((divider, idx) => {
          gsap.set(divider, {
            scaleX: idx === 0 ? 1 : 0,
            transformOrigin: "left center",
          });
        });

        if (progressBar) {
          gsap.set(progressBar, {
            scaleX: 1 / total,
            transformOrigin: "left center",
          });
        }

        const activateScene = (nextIndex: number, direction: 1 | -1) => {
          if (nextIndex === activeIndex || !photos[nextIndex] || !copies[nextIndex]) {
            return;
          }

          const prevIndex = activeIndex;
          activeIndex = nextIndex;

          const copyDuration = prefersReducedMotion ? 0 : 0.5;
          const photoDuration = prefersReducedMotion ? 0 : 0.65;
          const enterY = prefersReducedMotion ? 0 : direction > 0 ? 18 : -18;
          const exitY = prefersReducedMotion ? 0 : direction > 0 ? -12 : 12;

          // Salida de fotografía previa
          const prevPhoto = photos[prevIndex];
          if (prevPhoto) {
            gsap.to(prevPhoto, {
              opacity: 0,
              zIndex: 1,
              duration: photoDuration * 0.85,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          // Crossfade de nueva fotografía + micro-settle orgánico
          const nextPhoto = photos[nextIndex];
          gsap.to(nextPhoto, {
            opacity: 1,
            zIndex: 2,
            duration: photoDuration,
            ease: "power2.out",
            overwrite: "auto",
          });

          const nextImg = photoImgs[nextIndex];
          if (nextImg && !prefersReducedMotion) {
            gsap.fromTo(
              nextImg,
              { scale: 1.06 },
              {
                scale: 1,
                duration: 1.05,
                ease: "power2.out",
                overwrite: "auto",
              }
            );
          }

          // Salida limpia del texto previo
          const prevCopy = copies[prevIndex];
          if (prevCopy) {
            gsap.to(prevCopy, {
              autoAlpha: 0,
              y: exitY,
              pointerEvents: "none",
              duration: copyDuration * 0.7,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          // Entrada dosificada del texto activo
          const nextCopy = copies[nextIndex];
          gsap.fromTo(
            nextCopy,
            {
              autoAlpha: 0,
              y: enterY,
              pointerEvents: "none",
            },
            {
              autoAlpha: 1,
              y: 0,
              pointerEvents: "auto",
              duration: copyDuration,
              ease: "power3.out",
              overwrite: "auto",
            }
          );

          // Trazo de línea dorada divisoria
          const prevDivider = dividers[prevIndex];
          if (prevDivider) {
            gsap.to(prevDivider, {
              scaleX: 0,
              duration: copyDuration * 0.5,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          const nextDivider = dividers[nextIndex];
          if (nextDivider) {
            gsap.fromTo(
              nextDivider,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: "power2.out",
                overwrite: "auto",
              }
            );
          }
        };

        ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBar) {
              const minFloor = 1 / total;
              const mapped = minFloor + self.progress * (1 - minFloor);
              gsap.set(progressBar, { scaleX: Math.min(1, Math.max(minFloor, mapped)) });
            }

            const nextIndex = Math.min(total - 1, Math.floor(self.progress * total));
            if (nextIndex !== activeIndex) {
              activateScene(nextIndex, nextIndex > activeIndex ? 1 : -1);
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
