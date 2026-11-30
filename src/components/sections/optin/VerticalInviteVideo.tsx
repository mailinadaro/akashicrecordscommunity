"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export interface VerticalInviteVideoProps {
  videoSrc: string;
  posterSrc: string;
  title?: string;
  /** Optional cutoff timestamp in seconds to exclude trailing outro/CTA clips. */
  maxDurationSeconds?: number;
}

export default function VerticalInviteVideo({
  videoSrc,
  posterSrc,
  title = "Invitación en video de Tamara Ciriza para Entre Dos Ciclos",
  maxDurationSeconds,
}: VerticalInviteVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const effectiveSrc =
    maxDurationSeconds !== undefined
      ? `${videoSrc}#t=0,${maxDurationSeconds}`
      : videoSrc;

  const enforceCutoff = useCallback((): boolean => {
    const video = videoRef.current;
    if (!video || maxDurationSeconds === undefined) return false;
    if (video.currentTime < maxDurationSeconds) return false;

    if (video.muted) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => setIsPlaying(false));
      }
      return false;
    }

    video.pause();
    video.currentTime = maxDurationSeconds;
    setIsPlaying(false);
    return true;
  }, [maxDurationSeconds]);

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

  // Frame-accurate cutoff watcher while playing (zero React state writes per frame)
  useEffect(() => {
    if (!isPlaying || maxDurationSeconds === undefined) return;
    let rafId = 0;

    const tick = () => {
      const stopped = enforceCutoff();
      if (!stopped) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, maxDurationSeconds, enforceCutoff]);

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
      if (
        maxDurationSeconds !== undefined &&
        video.currentTime >= maxDurationSeconds - 0.1
      ) {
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
      if (
        maxDurationSeconds !== undefined &&
        video.currentTime >= maxDurationSeconds - 0.1
      ) {
        video.currentTime = 0;
      }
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
      data-testid="tamara-invite-video"
      className="relative w-full max-w-[250px] sm:max-w-[270px] lg:max-w-none lg:w-auto lg:h-[380px] xl:h-[410px] aspect-[9/16] mx-auto overflow-hidden rounded-2xl border border-gold-400/40 bg-plum-950 shadow-2xl shadow-black/60"
    >
      <video
        ref={videoRef}
        src={effectiveSrc}
        poster={posterSrc}
        muted={isMuted}
        loop={isMuted && maxDurationSeconds === undefined}
        playsInline
        preload="metadata"
        aria-label={title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={() => {
          enforceCutoff();
        }}
        onClick={handleSurfaceClick}
        className="w-full h-full object-cover object-center cursor-pointer"
      />

      {/* Gradiente sutil en la franja inferior para contraste de controles sin tapar subtítulos */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12041c]/90 via-[#12041c]/35 to-transparent" />

      {isMuted ? (
        <button
          type="button"
          onClick={handleEnableSound}
          aria-label={
            prefersReducedMotion && !isPlaying
              ? "Reproducir video con sonido"
              : "Activar sonido del video"
          }
          className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-gold-300/75 bg-[#160522]/90 px-3.5 py-2 text-xs font-semibold text-[#FFF0D6] shadow-lg backdrop-blur-md transition-transform duration-150 hover:bg-plum-900 active:scale-[0.98] cursor-pointer whitespace-nowrap"
        >
          {prefersReducedMotion && !isPlaying ? (
            <Play className="w-3.5 h-3.5 text-gold-300 shrink-0" strokeWidth={2} aria-hidden="true" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-gold-300 shrink-0" strokeWidth={2} aria-hidden="true" />
          )}
          <span>
            {prefersReducedMotion && !isPlaying ? "Ver invitación" : "Activar sonido"}
          </span>
        </button>
      ) : (
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gold-300/60 bg-[#160522]/90 text-[#FFF0D6] shadow-md backdrop-blur-md transition-transform duration-150 hover:bg-plum-900 active:scale-[0.98] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-gold-200" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 text-gold-200" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label="Silenciar video"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gold-300/60 bg-[#160522]/90 text-[#FFF0D6] shadow-md backdrop-blur-md transition-transform duration-150 hover:bg-plum-900 active:scale-[0.98] cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-gold-200" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
