"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const loopRoot = "/media/motion/hero-loop";

export default function MotionHeroLoop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(videoRef, false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (video === null) {
      return;
    }
    if (inView && !reducedMotion) {
      video.muted = true;
      video.play().catch(() => undefined);
      return;
    }
    video.pause();
  }, [inView, reducedMotion]);

  return (
    <video
      ref={videoRef}
      poster={`${loopRoot}.jpg`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      className="pointer-events-none absolute inset-0 size-full rounded-full object-cover opacity-50"
    >
      <source src={`${loopRoot}.mp4`} type="video/mp4" />
      <source src={`${loopRoot}.webm`} type="video/webm" />
    </video>
  );
}
