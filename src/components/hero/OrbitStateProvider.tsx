"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import type { AccentColor } from "@/constants";
import type { PortraitMorph } from "@/components/hero/portraitMorph";
import { starfield } from "@/components/three/orbitConfig";

export interface OrbitTuning {
  readonly speed: number;
  readonly shapeSize: number;
  readonly stars: number;
}

export const defaultOrbitTuning = { speed: 1, shapeSize: 1, stars: starfield.count } as const satisfies OrbitTuning;

export interface OrbitState {
  readonly ready: boolean;
  readonly hasInteracted: boolean;
  readonly tint: AccentColor;
  readonly tintSelections: number;
  readonly tuning: OrbitTuning;
  readonly portraitMorph: RefObject<PortraitMorph>;
  readonly hintRef: RefObject<HTMLSpanElement | null>;
  readonly markReady: () => void;
  readonly markInteracted: () => void;
  readonly advanceTint: () => void;
  readonly selectTint: (tint: AccentColor) => void;
  readonly tune: (tuning: Partial<OrbitTuning>) => void;
}

const OrbitStateContext = createContext<OrbitState | null>(null);

const defaultTints = ["yellow"] as const satisfies readonly AccentColor[];

export interface OrbitStateProviderProps {
  readonly children: ReactNode;
  readonly tints?: readonly AccentColor[];
}

export default function OrbitStateProvider({ children, tints = defaultTints }: OrbitStateProviderProps) {
  const [ready, setReady] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [tintIndex, setTintIndex] = useState(0);
  const [tintSelections, setTintSelections] = useState(0);
  const [tuning, setTuning] = useState<OrbitTuning>(defaultOrbitTuning);
  const portraitMorph = useRef<PortraitMorph>({ shape: "diamond", progress: 0 });
  const hintRef = useRef<HTMLSpanElement>(null);
  const tint = tints[tintIndex % tints.length] ?? defaultTints[0];

  const markReady = useCallback((): void => setReady(true), []);
  const markInteracted = useCallback((): void => setHasInteracted(true), []);
  const advanceTint = useCallback((): void => setTintIndex((index) => index + 1), []);
  const selectTint = useCallback(
    (next: AccentColor): void => {
      setTintIndex(Math.max(tints.indexOf(next), 0));
      setTintSelections((count) => count + 1);
    },
    [tints],
  );

  const tune = useCallback(
    (next: Partial<OrbitTuning>): void => setTuning((current) => ({ ...current, ...next })),
    [],
  );

  const value = useMemo(
    (): OrbitState => ({ ready, hasInteracted, tint, tintSelections, tuning, portraitMorph, hintRef, markReady, markInteracted, advanceTint, selectTint, tune }),
    [ready, hasInteracted, tint, tintSelections, tuning, markReady, markInteracted, advanceTint, selectTint, tune],
  );

  return <OrbitStateContext value={value}>{children}</OrbitStateContext>;
}

export function useOrbitState(): OrbitState {
  const state = useContext(OrbitStateContext);
  if (state === null) {
    throw new Error("useOrbitState must be used inside OrbitStateProvider");
  }
  return state;
}
