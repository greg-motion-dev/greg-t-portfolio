"use client";

import type { ReactNode } from "react";
import { disciplineAccent, type PortraitTintContent } from "@/constants";
import AccentPicker from "@/components/hero/AccentPicker";
import MorphPortrait from "@/components/hero/MorphPortrait";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";

export interface PortraitTintPickerProps extends PortraitTintContent {
  readonly children: ReactNode;
}

export default function PortraitTintPicker({ label, disciplines, tintLabels, children }: PortraitTintPickerProps) {
  const { selectTint } = useOrbitState();

  return (
    <>
      <MorphPortrait>{children}</MorphPortrait>
      <AccentPicker
        label={label}
        disciplines={disciplines}
        tintLabels={tintLabels}
        onSelect={(discipline) => selectTint(disciplineAccent[discipline])}
        className="pointer-events-auto absolute top-full left-1/2 mt-5 -translate-x-1/2 md:mt-7"
      />
    </>
  );
}
