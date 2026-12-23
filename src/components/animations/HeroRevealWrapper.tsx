"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface HeroRevealWrapperProps {
  backgroundNode: React.ReactNode;
  contentNode: React.ReactNode;
  theme?: "dark" | "light";
}

export default function HeroRevealWrapper({
  backgroundNode,
  contentNode,
  theme = "dark",
}: HeroRevealWrapperProps) {
  const isLight = theme === "light";
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const bgElement = containerRef.current.querySelector('.hero-bg');
    const contentElement = containerRef.current.querySelector('.hero-content');
    const contentItems = gsap.utils.toArray('.hero-content-item', containerRef.current);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Animación de Entrada (Zoom in/out)
    if (bgElement) {
      tl.from(bgElement, {
        scale: isLight ? 1.07 : 1.3,
        duration: isLight ? 1.8 : 2.5,
      });

      // Efecto Parallax al hacer Scroll
      gsap.to(bgElement, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // 2. Animación en cascada de los textos (Stagger)
    if (contentItems.length) {
      tl.from(contentItems, {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
      }, "-=1.5");
    }

    // 3. Desvanecimiento de todo el bloque de contenido al bajar
    if (contentElement) {
      gsap.to(contentElement, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: '40% top',
          end: 'bottom 20%',
          scrub: true,
        },
      });
    }
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className={`relative w-full min-h-[100dvh] flex items-center justify-center px-4 sm:px-6 md:px-12 overflow-hidden ${
        isLight
          ? "py-16 sm:py-20 lg:py-24 bg-[#FAF9F7] border-b border-border-default"
          : "py-12 bg-black"
      }`}
    >
      <div className="hero-bg absolute inset-0 z-0 origin-center">
        {backgroundNode}
      </div>

      <div
        className={`hero-content relative z-10 w-full ${
          isLight
            ? "max-w-7xl text-plum-950"
            : "max-w-5xl text-white"
        }`}
      >
        {contentNode}
      </div>
    </section>
  );
}