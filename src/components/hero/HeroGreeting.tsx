"use client";

import type { AccentColor } from "@/constants";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import { accentTextClasses } from "@/components/ui/accentClasses";

export interface HeroGreetingProps {
  readonly text: string;
  readonly accent?: AccentColor;
  readonly className: string;
}

export default function HeroGreeting({ text, accent, className }: HeroGreetingProps) {
  const { tint } = useOrbitState();
  return (
    <p
      data-inspect="HeroGreeting"
      data-inspect-kind="text"
      className={`pointer-events-auto font-mono text-sm md:text-base hero-xl:text-xl ${accentTextClasses[accent ?? tint]} ${className}`}
    >
      {text}
    </p>
  );
}
