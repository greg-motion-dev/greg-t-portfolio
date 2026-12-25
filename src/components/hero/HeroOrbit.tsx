"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useFinePointer, useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { starfield, type OrbitLayout } from "@/components/three/orbitConfig";
import type { AccentColor } from "@/constants";
import OrbitFallback from "./OrbitFallback";
import { useOrbitState } from "./OrbitStateProvider";

const OrbitalCanvas = dynamic(() => import("@/components/three/OrbitalCanvas"), {
  ssr: false,
});

const hintSlidePx = 40;

const pointerClasses = {
  interactive: "cursor-grab active:cursor-grabbing",
  passive: "pointer-events-none",
} as const;

const canvasVisibilityClasses = {
  visible: "opacity-100",
  hidden: "opacity-0",
} as const;

export interface HeroOrbitProps {
  readonly speed?: number;
  readonly shapeSize?: number;
  readonly stars?: number;
  readonly accent?: AccentColor;
  readonly tintSeconds?: number;
}

export default function HeroOrbit({ speed = 1, shapeSize = 1, stars = starfield.count, accent, tintSeconds = 1.5 }: HeroOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const wideViewport = useMediaQuery("(min-width: 48rem)");
  const narrowViewport = !useMediaQuery("(min-width: 24rem)");
  const layout: OrbitLayout = wideViewport ? "wide" : narrowViewport ? "narrow" : "compact";
  const webGLSupported = useWebGLSupport();
  const { ready, tint, portraitMorph, hintRef, hasInteracted, markReady, markInteracted } = useOrbitState();
  const interactive = webGLSupported && finePointer;
  const slideHint = useCallback(
    (amount: number): void => {
      const hint = hintRef.current;
      if (hint === null) {
        return;
      }
      hint.style.setProperty("translate", `${amount * hintSlidePx}px`);
      hint.dataset.grabbing = String(amount > 0);
    },
    [hintRef],
  );

  return (
    <div
      ref={containerRef}
      data-live-canvas
      aria-hidden="true"
      className={`absolute top-1/2 left-1/2 -z-10 size-[60.8rem] -translate-x-1/2 -translate-y-1/2 md:size-[91rem] hero-xl:size-[118.3rem] ${pointerClasses[interactive ? "interactive" : "passive"]}`}
    >
      <OrbitFallback visible={!ready} />
      {webGLSupported ? (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${canvasVisibilityClasses[ready ? "visible" : "hidden"]}`}
        >
          <OrbitalCanvas
            animate={!reducedMotion}
            interactive={interactive}
            active={inView}
            layout={layout}
            tint={accent ?? tint}
            speed={speed}
            shapeSize={shapeSize}
            stars={stars}
            tintSeconds={tintSeconds}
            portraitMorph={portraitMorph}
            hinting={interactive && !hasInteracted}
            onNudge={slideHint}
            onReady={markReady}
            onFirstInteraction={markInteracted}
          />
        </div>
      ) : null}
    </div>
  );
}
