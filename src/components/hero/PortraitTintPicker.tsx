"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { disciplineAccent, disciplineShape, heroPortrait, type AccentColor, type ProjectDiscipline } from "@/constants";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import { portraitClipPath } from "@/components/hero/portraitMorph";
import { accentBgClasses, accentTextClasses } from "@/components/ui/accentClasses";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const burstPieces = Array.from({ length: 16 }, (_, index) => ({
  angle: (index / 16) * Math.PI * 2 + (index % 2) * 0.15,
  distance: 1.55 + (index % 3) * 0.25,
  scale: 0.7 + (index % 4) * 0.25,
}));

const transitionClasses = "transition-colors duration-400 motion-reduce:transition-none";

export interface PortraitTintPickerProps {
  readonly label: string;
  readonly disciplines: readonly ProjectDiscipline[];
  readonly tintLabels: Readonly<Record<AccentColor, string>>;
  readonly children: ReactNode;
}

export default function PortraitTintPicker({ label, disciplines, tintLabels, children }: PortraitTintPickerProps) {
  const portraitRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();
  const { tint, selectTint, portraitMorph } = useOrbitState();
  const { contextSafe } = useGSAP();
  const photoColours = tint === "yellow";
  const tintShape = disciplines.find((discipline) => disciplineAccent[discipline] === tint);

  const playMorph = (discipline: ProjectDiscipline): void => {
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
        morph.shape = disciplineShape[discipline];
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

  const handleSelect = (discipline: ProjectDiscipline): void => {
    selectTint(disciplineAccent[discipline]);
    contextSafe(() => playMorph(discipline))();
  };

  return (
    <>
      <div ref={portraitRef} className="relative isolate -z-20 -m-16.5 [clip-path:circle(25%)] md:-m-24.75 hero-xl:-m-[8.04375rem]">
        <div
          className={`relative p-16.5 transition-[filter] duration-400 motion-reduce:transition-none md:p-24.75 hero-xl:p-[8.04375rem] ${photoColours ? "brightness-100 grayscale-0" : "brightness-135 grayscale"}`}
        >
          <div aria-hidden="true" className="absolute inset-0" style={{ backgroundColor: heroPortrait.backdrop }} />
          <div aria-hidden="true" className="absolute inset-x-1/4 top-[72.5%] bottom-0 bg-black" />
          {children}
        </div>
        <div aria-hidden="true" className={`absolute inset-0 mix-blend-multiply ${transitionClasses} ${photoColours ? "bg-white" : accentBgClasses[tint]}`} />
      </div>
      <div ref={burstRef} aria-hidden="true" className={`pointer-events-none absolute top-1/2 left-1/2 ${accentTextClasses[tint]}`}>
        {burstPieces.map((piece) => (
          <span key={piece.angle} className="absolute -top-1.5 -left-1.5 size-3 opacity-0">
            {tintShape ? <ShapeMarker shape={disciplineShape[tintShape]} className="size-full" /> : null}
          </span>
        ))}
      </div>
      <div
        role="group"
        aria-label={label}
        className="pointer-events-auto absolute top-full left-1/2 mt-5 flex -translate-x-1/2 gap-2 md:mt-7"
      >
        {disciplines.map((discipline) => {
          const accent = disciplineAccent[discipline];
          const selected = accent === tint;
          return (
            <button
              key={discipline}
              type="button"
              aria-label={tintLabels[accent]}
              aria-pressed={selected}
              onClick={() => handleSelect(discipline)}
              className={`focus-ring flex size-8 cursor-pointer items-center justify-center border bg-canvas ${transitionClasses} ${accentTextClasses[accent]} ${selected ? "border-current" : "border-white/10 hover:border-white/40"}`}
            >
              <ShapeMarker shape={disciplineShape[discipline]} className="size-3" />
            </button>
          );
        })}
      </div>
    </>
  );
}
