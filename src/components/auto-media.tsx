"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import clsx from "clsx";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type AutoMediaProps = {
  alt: string;
  posterSrc: string;
  mediaSrc?: string;
  priority?: boolean;
  className?: string;
};

export function AutoMedia({
  alt,
  posterSrc,
  mediaSrc,
  priority = false,
  className,
}: AutoMediaProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(Boolean(priority && mediaSrc));

  const syncPlayback = useEffectEvent((nextVisible: boolean) => {
    const videoNode = videoRef.current;

    if (!videoNode || prefersReducedMotion || !mediaSrc || !shouldLoadVideo) {
      return;
    }

    if (nextVisible) {
      void videoNode.play().catch(() => undefined);
      return;
    }

    videoNode.pause();
  });

  useEffect(() => {
    const containerNode = containerRef.current;

    if (!mediaSrc || prefersReducedMotion || !containerNode) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const nextVisible = entry.isIntersecting && entry.intersectionRatio > 0.55;

          setIsVisible(nextVisible);

          if (entry.isIntersecting && entry.intersectionRatio > 0.18) {
            setShouldLoadVideo(true);
          }
        }
      },
      {
        threshold: [0.18, 0.55, 0.8],
      },
    );

    observer.observe(containerNode);

    return () => {
      observer.disconnect();
    };
  }, [mediaSrc, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause();
      return;
    }

    syncPlayback(isVisible);
  }, [isVisible, mediaSrc, prefersReducedMotion, shouldLoadVideo]);

  return (
    <div
      ref={containerRef}
      className={clsx("media-frame h-full min-h-[24rem] w-full", className)}
    >
      <Image
        src={posterSrc}
        alt={alt}
        fill
        priority={priority}
        className={clsx(
          "object-cover transition-transform duration-[1.5s] ease-out",
          isVisible ? "scale-100" : "scale-[1.05]"
        )}
        sizes="(min-width: 1024px) 42vw, 92vw"
      />
      {mediaSrc && shouldLoadVideo && !prefersReducedMotion ? (
        <video
          ref={videoRef}
          className={clsx(
            "absolute inset-0 h-full w-full object-cover transition-all duration-[1.5s] ease-out",
            isVisible ? "scale-100 opacity-100" : "scale-[1.05] opacity-0"
          )}
          muted
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          poster={posterSrc}
        >
          <source src={mediaSrc} type="video/mp4" />
        </video>
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,12,10,0.08),rgba(17,12,10,0.55))]" />
      <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[0.72rem] font-medium uppercase tracking-[0.24em] text-white/80">
        <span>Immersive Deck Mode</span>
        <span>{mediaSrc ? "Autoplay Story Reel" : "Poster Stage"}</span>
      </div>
    </div>
  );
}
