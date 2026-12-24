"use client";

import dynamic from "next/dynamic";
import { useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import type { InspectContent } from "@/constants";
import { defaultOrbitTuning, useOrbitState } from "@/components/hero/OrbitStateProvider";

const HeroInspector = dynamic(() => import("@/components/inspect/HeroInspector"), { ssr: false });

export interface InspectButtonProps {
  readonly labels: InspectContent;
}

export default function InspectButton({ labels }: InspectButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [hero, setHero] = useState<HTMLElement | null>(null);
  const { tint, selectTint, tune } = useOrbitState();

  const reset = (): void => {
    if (tint !== "yellow") {
      selectTint("yellow");
    }
    tune(defaultOrbitTuning);
  };

  const close = (returnFocus: boolean): void => {
    reset();
    setHero(null);
    if (returnFocus) {
      buttonRef.current?.focus({ preventScroll: true });
    }
  };

  const toggle = (event: MouseEvent<HTMLButtonElement>): void => {
    if (hero !== null) {
      close(false);
      return;
    }
    setHero(event.currentTarget.closest("section"));
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={hero !== null}
        onClick={toggle}
        className={`focus-ring pointer-events-auto absolute top-full left-1/2 mt-5 flex h-8 -translate-x-1/2 items-center gap-2 border bg-canvas px-3 font-mono text-xs whitespace-nowrap transition-colors motion-reduce:transition-none md:mt-7 ${hero ? "border-white/40 text-ink" : "border-white/10 text-ink-muted hover:border-white/40 hover:text-ink"}`}
      >
        <span aria-hidden="true">{"</>"}</span>
        {labels.openLabel}
      </button>
      {hero ? createPortal(<HeroInspector hero={hero} labels={labels} onReset={reset} onClose={close} />, hero) : null}
    </>
  );
}
