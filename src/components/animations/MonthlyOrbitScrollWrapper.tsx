"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface MonthlyOrbitScrollWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * Capa 2 (Animaciones): Sincroniza la rueda orbital sticky izquierda con las
 * 4 tarjetas de momentos de la columna derecha exclusivamente mediante scroll.
 * Cero timers automáticos, cero clics requeridos.
 */
export default function MonthlyOrbitScrollWrapper({
  children,
  className = "",
}: MonthlyOrbitScrollWrapperProps) {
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
        const cards = gsap.utils.toArray<HTMLElement>("[data-orbit-card]", root);
        const nodes = gsap.utils.toArray<HTMLElement>("[data-orbit-node]", root);
        const centerIcons = gsap.utils.toArray<HTMLElement>(
          "[data-orbit-center-icon]",
          root
        );
        const arc = root.querySelector<SVGGElement>("[data-orbit-arc]");
        const centerNum = root.querySelector<HTMLElement>("[data-orbit-center-num]");

        if (!cards.length) return;

        const total = cards.length;
        const totalLabel = String(total).padStart(2, "0");
        let activeIndex = -1;

        const applyActiveState = (nextIndex: number, immediate = false) => {
          if (nextIndex === activeIndex || nextIndex < 0 || nextIndex >= total) {
            return;
          }
          activeIndex = nextIndex;

          const duration = immediate || prefersReducedMotion ? 0 : 0.65;

          // 1. Rotación suave del arco luminoso dorado sobre el anillo SVG
          if (arc) {
            gsap.to(arc, {
              rotation: nextIndex * 90 - 90,
              svgOrigin: "180 180",
              duration,
              ease: "power3.out",
              overwrite: "auto",
            });
          }

          // 2. Estado visual de los 4 nodos cardinales en la rueda sticky
          nodes.forEach((node, idx) => {
            node.dataset.active = idx === nextIndex ? "true" : "false";
          });

          // 3. Foco editorial de las 4 tarjetas sólidas en la columna derecha
          cards.forEach((card, idx) => {
            card.dataset.active = idx === nextIndex ? "true" : "false";
          });

          // 4. Medallón central (ícono + contador 0X / 04)
          centerIcons.forEach((iconEl, idx) => {
            gsap.to(iconEl, {
              autoAlpha: idx === nextIndex ? 1 : 0,
              scale: idx === nextIndex ? 1 : 0.85,
              duration: immediate || prefersReducedMotion ? 0 : 0.3,
              ease: "power2.out",
              overwrite: "auto",
            });
          });

          if (centerNum) {
            centerNum.textContent = `${String(nextIndex + 1).padStart(2, "0")} / ${totalLabel}`;
          }
        };

        // Estado inicial determinista en la instancia 01
        applyActiveState(0, true);

        // Cada tarjeta dispara la etapa correspondiente al entrar en la zona central del viewport
        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 58%",
            end: "bottom 42%",
            invalidateOnRefresh: true,
            onEnter: () => applyActiveState(idx),
            onEnterBack: () => applyActiveState(idx),
          });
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
