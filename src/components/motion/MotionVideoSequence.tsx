"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";

export interface MotionVideoSequenceProps {
  readonly children: ReactNode;
}

const adMaxSeconds = 17;
const playbackZone = "-25% 0px -25% 0px";

function visibleVideos(container: HTMLElement): readonly HTMLVideoElement[] {
  return [...container.querySelectorAll("video")].filter((video) => video.getClientRects().length > 0);
}

function targetVideo(target: Element): HTMLVideoElement | null {
  if (target instanceof HTMLVideoElement) {
    return target;
  }
  return target.closest("[data-video-frame]")?.querySelector("video") ?? null;
}

function loopsAsAds(videos: readonly HTMLVideoElement[]): boolean {
  return videos.every((video) => Number(video.dataset.seconds) <= adMaxSeconds);
}

export default function MotionVideoSequence({ children }: MotionVideoSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (container === null || reducedMotion) {
      return;
    }
    let index = 0;
    let inView = false;
    let finished = false;
    let takenOver = false;

    const current = (): HTMLVideoElement | undefined => visibleVideos(container)[index];

    const playCurrent = () => {
      const video = current();
      if (video === undefined || !inView || finished || takenOver) {
        return;
      }
      video.muted = true;
      video.play().catch(() => undefined);
    };

    const pauseCurrent = () => {
      if (!takenOver) {
        current()?.pause();
      }
    };

    const handleEnded = (event: Event) => {
      if (takenOver || event.target !== current()) {
        return;
      }
      const videos = visibleVideos(container);
      index += 1;
      if (index >= videos.length) {
        index = 0;
        finished = !loopsAsAds(videos);
      }
      playCurrent();
    };

    const handleTakeOver = (event: Event) => {
      const chosen = event.target instanceof Element ? targetVideo(event.target) : null;
      if (takenOver || chosen === null) {
        return;
      }
      const video = current();
      if (video !== chosen) {
        video?.pause();
      }
      takenOver = true;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false;
        if (inView) {
          playCurrent();
          return;
        }
        pauseCurrent();
      },
      { rootMargin: playbackZone },
    );
    observer.observe(container);
    container.addEventListener("ended", handleEnded, true);
    container.addEventListener("pointerdown", handleTakeOver, true);
    container.addEventListener("keydown", handleTakeOver, true);

    return () => {
      observer.disconnect();
      container.removeEventListener("ended", handleEnded, true);
      container.removeEventListener("pointerdown", handleTakeOver, true);
      container.removeEventListener("keydown", handleTakeOver, true);
      pauseCurrent();
    };
  }, [reducedMotion]);

  return <div ref={containerRef}>{children}</div>;
}
