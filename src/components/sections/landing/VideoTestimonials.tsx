"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, RotateCcw } from "lucide-react";
import VideoTestimonialsKinematicWrapper from "@/components/animations/VideoTestimonialsKinematicWrapper";
import RichText from "@/components/ui/atoms/RichText";

export interface TestimonialItem {
  id: string;
  name: string;
  quote?: string;
  videoSrc: string;
  posterSrc?: string;
  objectPosition?: string;
  startTime?: number;
}

export interface VideoTestimonialsProps {
  id?: string;
  eyebrow?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  subtitle?: string;
  items?: readonly TestimonialItem[];
  theme?: "light" | "dark";
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ruben",
    name: "Rubén",
    quote:
      "Solía ser muy escéptico, y aquí descubrí que realmente puedo **acceder a la lectura de mis propios Registros Akáshicos**.",
    videoSrc: "/testimonios/testimonioRuben.mp4",
    posterSrc: "/testimonios/poster-ruben.jpg",
    objectPosition: "object-[48%_center]",
    startTime: 1.8,
  },
  {
    id: "coco",
    name: "Coco Siles",
    quote:
      "Pude **materializar la sabiduría más profunda de mi ser** y canalizarla a través de una práctica constante y diaria.",
    videoSrc: "/testimonios/testimonioCoco.mp4",
    posterSrc: "/testimonios/poster-coco.jpg",
    objectPosition: "object-center",
    startTime: 0,
  },
  {
    id: "luzan",
    name: "Luzan",
    quote:
      "La comunidad ha sido parte fundamental de mi proceso: **se siente la calidez del grupo y el acompañamiento** desde el principio.",
    videoSrc: "/testimonios/testimonioLuzan.mp4",
    posterSrc: "/testimonios/poster-luzan.jpg",
    objectPosition: "object-center",
    startTime: 0,
  },
  {
    id: "karina",
    name: "Karina",
    quote:
      "Antes me sentía perdida en el ego; hoy me siento en **mayor conexión con mi alma, mis guías y mis maestros**.",
    videoSrc: "/testimonios/testimonioKarina.mp4",
    posterSrc: "/testimonios/poster-karina.jpg",
    objectPosition: "object-center",
    startTime: 0.6,
  },
];

export default function VideoTestimonials({
  id = "testimonios",
  eyebrow = "Experiencias Compartidas",
  titlePrefix = "Lo que viven",
  titleHighlight = "quienes ya se iniciaron",
  subtitle = "Historias de transformación en primera persona.",
  items = TESTIMONIALS,
  theme = "light",
}: VideoTestimonialsProps = {}) {
  const isDark = theme === "dark";
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 280;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleTrackScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || items.length === 0) return;
    const cardStep = 280;
    const nextIndex = Math.min(
      items.length - 1,
      Math.max(0, Math.round(container.scrollLeft / cardStep))
    );
    setActiveIndex(nextIndex);
  };

  const handleTogglePlay = (itemId: string) => {
    const currentVideo = videoRefs.current[itemId];
    if (!currentVideo) return;

    if (playingId === itemId) {
      currentVideo.pause();
      setPlayingId(null);
    } else {
      // Pausar cualquier otro video activo
      if (playingId && videoRefs.current[playingId]) {
        videoRefs.current[playingId]?.pause();
      }

      const item = items.find((t) => t.id === itemId);
      // Saltar el fade-in negro inicial y arrancar cuando empieza a hablar
      if (item && item.startTime && currentVideo.currentTime < item.startTime) {
        currentVideo.currentTime = item.startTime;
      }

      currentVideo.muted = isMuted;
      currentVideo.play().catch((err) => {
        console.warn("Autoplay bloqueado:", err);
      });
      setPlayingId(itemId);
    }
  };

  const handleToggleMute = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    const currentVideo = videoRefs.current[itemId];
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (currentVideo) {
      currentVideo.muted = newMuted;
    }
  };

  const handleResetVideo = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    const currentVideo = videoRefs.current[itemId];
    const item = items.find((t) => t.id === itemId);
    if (currentVideo) {
      currentVideo.currentTime = item?.startTime || 0;
      currentVideo.play().catch(() => {});
      setPlayingId(itemId);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative w-full py-20 sm:py-24 lg:py-28 overflow-x-clip border-t ${
        isDark
          ? "bg-plum-950 text-gold-200 border-gold-400/20"
          : "bg-surface-secondary/40 text-text-primary border-border-default/60"
      }`}
    >
      <VideoTestimonialsKinematicWrapper>
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* =========================================================
              1. ENCABEZADO EDITORIAL CENTRADO
              ========================================================= */}
          <div data-testimonial-header className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            {eyebrow && (
              <span
                className={`type-label mb-3 block ${
                  isDark ? "text-[#F5EFE6]" : "text-gold-700"
                }`}
              >
                {eyebrow}
              </span>
            )}

            <h2
              id={`${id}-heading`}
              className={`type-h2 not-italic mb-3 ${
                isDark ? "text-white" : "text-plum-950"
              }`}
            >
              {titlePrefix} <span className="italic">{titleHighlight}</span>
            </h2>

            {subtitle && (
              <p
                className={`type-lead max-w-[54ch] mx-auto ${
                  isDark ? "text-[#F5EFE6]/90" : "text-plum-600"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* =========================================================
              2. CARRUSEL CON FLECHAS DE NAVEGACIÓN
              ========================================================= */}
          <div className="relative group/carousel">
            {/* Flecha Izquierda */}
            <button
              type="button"
              data-testimonial-nav
              onClick={() => handleScroll("left")}
              aria-label="Testimonio anterior"
              className="hidden sm:flex absolute -left-3 lg:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-surface-action-gold hover:bg-surface-action-gold-hover text-text-on-gold border border-white/20 items-center justify-center shadow-lg shadow-black/25 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold-700"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
            </button>

            {/* Flecha Derecha */}
            <button
              type="button"
              data-testimonial-nav
              onClick={() => handleScroll("right")}
              aria-label="Siguiente testimonio"
              className="hidden sm:flex absolute -right-3 lg:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-surface-action-gold hover:bg-surface-action-gold-hover text-text-on-gold border border-white/20 items-center justify-center shadow-lg shadow-black/25 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold-700"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
            </button>

            {/* Track de Tarjetas */}
            <div
              ref={scrollContainerRef}
              onScroll={handleTrackScroll}
              className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto overscroll-x-contain max-w-full scrollbar-none snap-x snap-mandatory py-4 px-2 sm:px-1 justify-start lg:justify-center"
            >
              {items.map((item) => {
                const isPlaying = playingId === item.id;
                const resolvedVideoSrc = item.posterSrc
                  ? item.videoSrc
                  : `${item.videoSrc}#t=${item.startTime && item.startTime > 0 ? item.startTime : 0.5}`;

                return (
                  <div
                    key={item.id}
                    data-testimonial-card
                    role="button"
                    tabIndex={0}
                    aria-label={
                      isPlaying
                        ? `Pausar testimonio en video de ${item.name}`
                        : `Reproducir testimonio en video de ${item.name}`
                    }
                    onClick={() => handleTogglePlay(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleTogglePlay(item.id);
                      }
                    }}
                    className={`relative shrink-0 w-[260px] sm:w-[275px] aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden bg-plum-950 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer snap-center group border hover:border-gold-500/80 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                      isDark ? "border-gold-400/30" : "border-border-default/60"
                    }`}
                  >
                  {/* Video Nativo con Adaptación Vertical y Poster o Frame Inicial */}
                  <video
                    ref={(el) => {
                      videoRefs.current[item.id] = el;
                    }}
                    src={resolvedVideoSrc}
                    poster={item.posterSrc}
                    preload={item.posterSrc ? "none" : "metadata"}
                    playsInline
                    loop
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      item.objectPosition || "object-center"
                    } ${!isPlaying ? "group-hover:scale-105" : ""}`}
                    onEnded={() => setPlayingId(null)}
                  />

                  {/* Gradiente Superior Protector */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 via-black/10 to-transparent pointer-events-none z-10" />

                  {/* Gradiente Inferior para Cita y Datos */}
                  <div
                    className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/95 via-plum-950/75 to-transparent px-4 sm:px-5 pt-20 pb-4 sm:pb-5 z-10 transition-opacity duration-300 ${
                      isPlaying ? "opacity-0 hover:opacity-100" : "opacity-100"
                    }`}
                  >
                    {item.quote && (
                      <p className="font-display italic text-sm leading-snug line-clamp-4 text-white/95 mb-2.5 drop-shadow-xs">
                        &ldquo;
                        <RichText
                          text={item.quote}
                          strongClassName="font-semibold text-gold-200"
                        />
                        &rdquo;
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[11px] uppercase tracking-wider text-[#F5EFE6] font-semibold drop-shadow-xs">
                        {item.name}
                      </span>
                    </div>
                  </div>

                  {/* Controles Flotantes Superiores cuando se está reproduciendo (mín. 44x44px táctil) */}
                  {isPlaying && (
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => handleToggleMute(e, item.id)}
                        aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                        className="w-11 h-11 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4 text-white/85" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-gold-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleResetVideo(e, item.id)}
                        aria-label="Reiniciar video"
                        className="w-11 h-11 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4 text-white/85" />
                      </button>
                    </div>
                  )}

                  {/* Botón Central de Play / Pause (Estilo Reel de la Referencia) */}
                  <div
                    className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-300 pointer-events-none ${
                      isPlaying ? "opacity-0 hover:opacity-100" : "opacity-100"
                    }`}
                  >
                    <div className="w-14 h-9 sm:w-16 sm:h-10 rounded-xl bg-white/95 text-plum-950 flex items-center justify-center shadow-lg shadow-black/30 group-hover:scale-110 group-hover:bg-surface-action-gold group-hover:text-text-on-gold transition-all duration-300 backdrop-blur-xs">
                      {isPlaying ? (
                        <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-5 h-5 fill-current translate-x-0.5" aria-hidden="true" />
                      )}
                    </div>
                  </div>

    
                </div>
              );
            })}
          </div>

          {/* Controles táctiles visibles solo en mobile (< 640px) */}
          {items.length > 1 && (
            <div className="sm:hidden mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                disabled={activeIndex === 0}
                aria-label="Testimonio anterior"
                className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                  isDark
                    ? "bg-plum-950/80 border-gold-400/45 text-gold-200 active:scale-95"
                    : "bg-surface-page border-border-default text-plum-950 active:scale-95"
                }`}
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" aria-live="polite">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {items.map((item, idx) => (
                    <span
                      key={item.id}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-6 bg-surface-action-gold"
                          : isDark
                            ? "w-2 bg-white/35"
                            : "w-2 bg-plum-600/30"
                      }`}
                    />
                  ))}
                </div>
                <span
                  className={`type-label ml-1 ${
                    isDark ? "text-gold-200/85" : "text-plum-600"
                  }`}
                >
                  {activeIndex + 1} / {items.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleScroll("right")}
                disabled={activeIndex >= items.length - 1}
                aria-label="Siguiente testimonio"
                className="w-11 h-11 rounded-full flex items-center justify-center border bg-surface-action-gold border-surface-action-gold text-text-on-gold transition-all cursor-pointer active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

    
      </div>
    </VideoTestimonialsKinematicWrapper>
  </section>
);
}
