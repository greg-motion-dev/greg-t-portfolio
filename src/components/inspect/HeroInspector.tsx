"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { disciplineAccent, disciplineOrder, type InspectContent } from "@/constants";
import AccentPicker from "@/components/hero/AccentPicker";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import CloseIcon from "@/components/icons/CloseIcon";
import InspectOutlines from "@/components/inspect/InspectOutlines";
import InspectSlider from "@/components/inspect/InspectSlider";
import { starfield } from "@/components/three/orbitConfig";
import { useCopyStatus } from "@/hooks/useCopyStatus";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const actionClasses =
  "focus-ring flex-1 border border-white/20 px-1 py-2 text-ink transition-colors hover:border-ink motion-reduce:transition-none";

export interface HeroInspectorProps {
  readonly hero: HTMLElement;
  readonly closing: boolean;
  readonly labels: InspectContent;
  readonly onReset: () => void;
  readonly onClose: (returnFocus: boolean) => void;
}

export default function HeroInspector({ hero, closing, labels, onReset, onClose }: HeroInspectorProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { tint, tuning, selectTint, tune } = useOrbitState();
  const { status, copy } = useCopyStatus();
  const reducedMotion = useReducedMotion();
  const code = `<HeroOrbit\n  speed={${tuning.speed}}\n  shapeSize={${tuning.shapeSize}}\n  stars={${tuning.stars}}\n  accent="${tint}"\n/>`;
  const copyLabels = { idle: labels.copyLabel, copied: labels.copiedLabel, failed: labels.failedLabel } as const;

  const closeOnEscape = useEffectEvent((event: KeyboardEvent): void => {
    if (event.key === "Escape" && document.querySelector("dialog[open]") === null) {
      onClose(true);
    }
  });
  const closeOutOfView = useEffectEvent((): void => {
    onClose(false);
  });

  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (event: KeyboardEvent): void => closeOnEscape(event);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting === false) {
        closeOutOfView();
      }
    });
    window.addEventListener("keydown", handleKeyDown);
    observer.observe(hero);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      observer.disconnect();
    };
  }, [hero]);

  return (
    <>
      <InspectOutlines hero={hero} closing={closing} />
      <div
        ref={panelRef}
        role="dialog"
        aria-label={labels.title}
        tabIndex={-1}
        inert={closing}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/20 bg-canvas px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] font-mono text-xs text-ink-muted outline-none transition-[opacity,translate] ease-appear motion-reduce:transition-none starting:translate-y-full xl:absolute xl:inset-auto xl:top-[calc(var(--spacing-nav)+1.5rem)] xl:right-6 xl:w-64 xl:border xl:py-4 xl:starting:translate-x-6 xl:starting:translate-y-0 xl:starting:opacity-0 ${closing ? "duration-300 translate-y-full xl:translate-x-6 xl:translate-y-0 xl:opacity-0" : "duration-600"}`}
      >
        <div className="flex items-center justify-between">
          <p className="text-ink">{labels.title}</p>
          <button
            type="button"
            aria-label={labels.closeLabel}
            onClick={() => onClose(true)}
            className="focus-ring -m-2 flex size-10 items-center justify-center text-ink transition-colors hover:text-brand-yellow motion-reduce:transition-none"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>
        <div className="mt-1 grid grid-cols-2 gap-x-6 gap-y-2 xl:mt-3 xl:grid-cols-1 xl:gap-y-3">
          <InspectSlider
            label={labels.speedLabel}
            value={tuning.speed}
            min={0}
            max={5}
            step={0.25}
            unit="×"
            disabled={reducedMotion}
            note={reducedMotion ? labels.reducedMotionNote : undefined}
            onChange={(speed) => tune({ speed })}
          />
          <InspectSlider
            label={labels.sizeLabel}
            value={tuning.shapeSize}
            min={0.5}
            max={2}
            step={0.25}
            unit="×"
            onChange={(shapeSize) => tune({ shapeSize })}
          />
          <InspectSlider
            label={labels.starsLabel}
            value={tuning.stars}
            min={0}
            max={starfield.count * 2}
            step={starfield.count / 2}
            onChange={(stars) => tune({ stars })}
          />
          <div>
            <p className="max-xl:sr-only">{labels.accentLabel}</p>
            <AccentPicker
              label={labels.accentLabel}
              disciplines={disciplineOrder}
              tintLabels={labels.accentNames}
              onSelect={(discipline) => selectTint(disciplineAccent[discipline])}
              className="xl:mt-2"
            />
          </div>
          <pre className="col-start-2 row-span-3 row-start-2 border border-white/10 bg-surface p-2 leading-4 text-ink xl:col-auto xl:row-auto xl:p-3">
            <code>{code}</code>
          </pre>
          <div className="flex gap-2 self-end">
            <button type="button" onClick={() => void copy(code)} className={actionClasses}>
              <span aria-live="polite">{copyLabels[status]}</span>
            </button>
            <button type="button" onClick={onReset} className={actionClasses}>
              {labels.resetLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
