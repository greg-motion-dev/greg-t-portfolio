"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { AccentColor } from "@/constants";

export interface OrbitState {
  readonly ready: boolean;
  readonly hasInteracted: boolean;
  readonly tint: AccentColor;
  readonly markReady: () => void;
  readonly markInteracted: () => void;
  readonly advanceTint: () => void;
}

const OrbitStateContext = createContext<OrbitState | null>(null);

const defaultTints = ["yellow"] as const satisfies readonly AccentColor[];

export interface OrbitStateProviderProps {
  readonly children: ReactNode;
  readonly tints?: readonly [AccentColor, ...AccentColor[]];
}

export default function OrbitStateProvider({ children, tints = defaultTints }: OrbitStateProviderProps) {
  const [ready, setReady] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [tintIndex, setTintIndex] = useState(0);
  const tint = tints[tintIndex % tints.length] ?? tints[0];

  const markReady = useCallback((): void => setReady(true), []);
  const markInteracted = useCallback((): void => setHasInteracted(true), []);
  const advanceTint = useCallback((): void => setTintIndex((index) => index + 1), []);

  const value = useMemo(
    (): OrbitState => ({ ready, hasInteracted, tint, markReady, markInteracted, advanceTint }),
    [ready, hasInteracted, tint, markReady, markInteracted, advanceTint],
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
