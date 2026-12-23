"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import type { AccentColor } from "@/constants";
import type { PortraitMorph } from "@/components/hero/portraitMorph";

export interface OrbitState {
  readonly ready: boolean;
  readonly hasInteracted: boolean;
  readonly tint: AccentColor;
  readonly portraitMorph: RefObject<PortraitMorph>;
  readonly markReady: () => void;
  readonly markInteracted: () => void;
  readonly advanceTint: () => void;
  readonly selectTint: (tint: AccentColor) => void;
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
  const portraitMorph = useRef<PortraitMorph>({ shape: "diamond", progress: 0 });
  const tint = tints[tintIndex % tints.length] ?? defaultTints[0];

  const markReady = useCallback((): void => setReady(true), []);
  const markInteracted = useCallback((): void => setHasInteracted(true), []);
  const advanceTint = useCallback((): void => setTintIndex((index) => index + 1), []);
  const selectTint = useCallback((next: AccentColor): void => setTintIndex(Math.max(tints.indexOf(next), 0)), [tints]);

  const value = useMemo(
    (): OrbitState => ({ ready, hasInteracted, tint, portraitMorph, markReady, markInteracted, advanceTint, selectTint }),
    [ready, hasInteracted, tint, markReady, markInteracted, advanceTint, selectTint],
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
