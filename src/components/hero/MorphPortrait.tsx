"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { disciplineAccent, disciplineOrder, disciplineShape, heroPortrait } from "@/constants";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import { portraitClipPath } from "@/components/hero/portraitMorph";
import { portraitFilterClasses, portraitOverlayClasses } from "@/components/hero/portraitTint";
import { accentTextClasses } from "@/components/ui/accentClasses";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const burstPieces = Array.from({ length: 16 }, (_, index) => ({
  angle: (index / 16) * Math.PI * 2 + (index % 2) * 0.15,
  distance: 1.55 + (index % 3) * 0.25,
  scale: 0.7 + (index % 4) * 0.25,
}));

export interface MorphPortraitProps {
  readonly children: ReactNode;
}

export default function MorphPortrait({ children }: MorphPortraitProps) {
  const portraitRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();
  const { tint, tintSelections, portraitMorph } = useOrbitState();
  const tintShape = disciplineShape[disciplineOrder.find((discipline) => disciplineAccent[discipline] === tint) ?? "frontend"];

  const playMorph = (): void => {
    const portrait = portraitRef.current;
    const burst = burstRef.current;
    if (portrait === null || burst === null || reducedMotion) {
      return;
    }
    const morph = portraitMorph.current;
    const radius = portrait.offsetWidth / 4;
    const applyMorph = (): void => {
      portrait.style.clipPath = portraitClipPath(morph);
    };
    timelineRef.current?.kill();
    const timeline = gsap.timeline({ onUpdate: applyMorph });
    timelineRef.current = timeline;
    timeline
      .to(morph, { progress: 0, duration: 0.2 * Math.abs(morph.progress), ease: "none" })
      .call(() => {
        morph.shape = tintShape;
      })
      .to(morph, { progress: 1, duration: 0.6, ease: "back.out(1.4)" })
      .to(morph, { progress: 0, duration: 0.7, ease: "power2.inOut" }, "+=0.45");
    gsap.killTweensOf(burst.children);
    gsap.set(burst.children, { x: 0, y: 0, scale: 0, opacity: 1 });
    Array.from(burst.children).forEach((piece, index) => {
      const path = burstPieces[index];
      if (path === undefined) {
        return;
      }
      const directionX = Math.cos(path.angle) * radius;
      const directionY = Math.sin(path.angle) * radius;
      timeline
        .fromTo(
          piece,
          { x: directionX, y: directionY },
          { x: directionX * path.distance, y: directionY * path.distance, duration: 1.1, ease: "power3.out" },
          0.15,
        )
        .to(piece, { scale: path.scale, duration: 0.25, ease: "back.out(2)" }, 0.15)
        .to(piece, { scale: 0, opacity: 0, duration: 0.45, ease: "power2.in" }, 0.8);
    });
  };

  useGSAP(
    () => {
      if (tintSelections > 0) {
        playMorph();
      }
    },
    { dependencies: [tintSelections] },
  );

  return (
    <>
      <div ref={portraitRef} className="relative isolate -z-20 -m-16.5 [clip-path:circle(25%)] md:-m-24.75 hero-xl:-m-[8.04375rem]">
        <div className={`relative p-16.5 md:p-24.75 hero-xl:p-[8.04375rem] ${portraitFilterClasses(tint)}`}>
          <div aria-hidden="true" className="absolute inset-0" style={{ backgroundColor: heroPortrait.backdrop }} />
          <div aria-hidden="true" className="absolute inset-x-1/4 top-[72.5%] bottom-0 bg-black" />
          {children}
        </div>
        <div aria-hidden="true" className={`absolute inset-0 ${portraitOverlayClasses(tint)}`} />
      </div>
      <div ref={burstRef} aria-hidden="true" className={`pointer-events-none absolute top-1/2 left-1/2 ${accentTextClasses[tint]}`}>
        {burstPieces.map((piece) => (
          <span key={piece.angle} className="absolute -top-1.5 -left-1.5 size-3 opacity-0">
            <ShapeMarker shape={tintShape} className="size-full" />
          </span>
        ))}
      </div>
    </>
  );
}
