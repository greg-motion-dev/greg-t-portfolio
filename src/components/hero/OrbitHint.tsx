"use client";

import ChevronDownIcon from "@/components/icons/ChevronDownIcon";
import HandIcon from "@/components/icons/HandIcon";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useOrbitState } from "./OrbitStateProvider";

const hintVisibilityClasses = {
  visible: "opacity-100",
  hidden: "opacity-0",
} as const;

export default function OrbitHint() {
  const { ready, hasInteracted, hintRef } = useOrbitState();
  const finePointer = useFinePointer();
  const webGLSupported = useWebGLSupport();
  const visible = webGLSupported && finePointer && ready && !hasInteracted;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-5 -translate-x-1/2 transition-opacity duration-500 group-has-aria-expanded/portrait:opacity-0 motion-reduce:transition-none lg:top-1/2 lg:bottom-auto lg:left-[218%] lg:mb-0 lg:-translate-y-1/2 ${hintVisibilityClasses[visible ? "visible" : "hidden"]}`}
    >
      <span
        ref={hintRef}
        className="group/hint flex items-center gap-1.5 text-ink-muted drop-shadow-[0_0_6px_var(--color-canvas)]"
      >
        <ChevronDownIcon className="size-4 rotate-90" />
        <HandIcon pose="open" className="size-9 group-data-[grabbing=true]/hint:hidden" />
        <HandIcon pose="closed" className="hidden size-9 group-data-[grabbing=true]/hint:block" />
        <ChevronDownIcon className="size-4 -rotate-90" />
      </span>
    </div>
  );
}
