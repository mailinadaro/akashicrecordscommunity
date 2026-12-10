"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export interface NewsletterVideoPlayerProps {
  readonly videoSrc: string;
  readonly posterSrc: string;
  readonly title: string;
}

export default function NewsletterVideoPlayer({
  videoSrc,
  posterSrc,
  title,
}: NewsletterVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = mediaQuery.matches;
    setPrefersReducedMotion(reduced);

    const video = videoRef.current;
    if (!video) return;

    if (reduced) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const handleEnableSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    setIsMuted(false);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      if (video.ended) {
        video.currentTime = 0;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  const handleSurfaceClick = () => {
    if (isMuted) {
      handleEnableSound();
      return;
    }
    handleTogglePlay();
  };

  return (
    <div
      data-testid="newsletter-invite-video"
      className="relative w-full aspect-video overflow-hidden rounded-2xl border border-gold-400/30 bg-[#1a0d26] shadow-[0_24px_70px_rgba(12,4,20,0.65)]"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted={isMuted}
        loop={isMuted}
        playsInline
        preload="metadata"
        aria-label={title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={handleSurfaceClick}
        className="w-full h-full object-cover object-center cursor-pointer"
      />

      {/* Sutil degradado inferior para garantizar contraste WCAG AA en controles */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160822]/90 via-[#160822]/35 to-transparent" />

      {isMuted ? (
        <button
          type="button"
          onClick={handleEnableSound}
          aria-label={
            prefersReducedMotion && !isPlaying
              ? "Reproducir video de invitación con sonido"
              : "Activar sonido del video de invitación"
          }
          className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-gold-300/75 bg-[#1a0b28]/90 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FFF3DE] shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-plum-950 hover:border-gold-300 active:scale-[0.98] cursor-pointer whitespace-nowrap"
        >
          {prefersReducedMotion && !isPlaying ? (
            <Play
              className="w-4 h-4 text-gold-300 shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          ) : (
            <VolumeX
              className="w-4 h-4 text-gold-300 shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}
          <span>
            {prefersReducedMotion && !isPlaying
              ? "Ver video con sonido"
              : "Activar sonido"}
          </span>
        </button>
      ) : (
        <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold-300/60 bg-[#1a0b28]/90 text-[#FFF3DE] shadow-md backdrop-blur-md transition-transform duration-150 hover:bg-plum-950 active:scale-[0.98] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-gold-200" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 text-gold-200" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label="Silenciar video"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold-300/60 bg-[#1a0b28]/90 text-[#FFF3DE] shadow-md backdrop-blur-md transition-transform duration-150 hover:bg-plum-950 active:scale-[0.98] cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-gold-200" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
