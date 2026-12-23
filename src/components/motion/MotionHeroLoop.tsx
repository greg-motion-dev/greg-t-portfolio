"use client";

import { useEffect, useRef } from "react";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import { accentBgClasses } from "@/components/ui/accentClasses";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const loopRoot = "/media/motion/hero-loop";

export default function MotionHeroLoop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(videoRef, false);
  const reducedMotion = useReducedMotion();
  const { tint, advanceTint } = useOrbitState();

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

  useEffect(() => {
    const video = videoRef.current;
    if (video === null) {
      return;
    }
    let previousTime = 0;
    const handleTimeUpdate = () => {
      if (video.currentTime < previousTime) {
        advanceTint();
      }
      previousTime = video.currentTime;
    };
    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [advanceTint]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-full opacity-90"
    >
      <video
        ref={videoRef}
        poster={`${loopRoot}.jpg`}
        muted
        loop
        playsInline
        preload="metadata"
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
      >
        <source src={`${loopRoot}.mp4`} type="video/mp4" />
        <source src={`${loopRoot}.webm`} type="video/webm" />
      </video>
      <div
        className={`absolute inset-0 mix-blend-multiply transition-colors duration-1500 ease-[cubic-bezier(0.37,0,0.63,1)] motion-reduce:transition-none ${accentBgClasses[tint]}`}
      />
    </div>
  );
}
