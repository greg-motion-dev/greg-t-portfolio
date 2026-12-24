"use client";

import { useEffect, useState } from "react";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface Outline {
  readonly name: string;
  readonly detail: string;
  readonly top: number;
  readonly left: number;
  readonly width: number;
  readonly height: number;
}

const colorTokens = ["ink", "ink-muted", "brand-yellow", "brand-teal", "brand-pink"] as const;
const labelGap = 12;
const staggerMs = 50;

const pixels = (value: string): string => `${Math.round(Number.parseFloat(value) * 10) / 10}px`;

function colorTokenOf(element: HTMLElement): string {
  const { color } = getComputedStyle(element);
  const probe = document.createElement("span");
  probe.style.transition = "none";
  element.append(probe);
  const token = colorTokens.find((name) => {
    probe.style.color = `var(--color-${name})`;
    return getComputedStyle(probe).color === color;
  });
  probe.remove();
  return token ?? color;
}

function detailOf(element: HTMLElement): string {
  const style = getComputedStyle(element);
  switch (element.dataset.inspectKind) {
    case "box":
      return `${element.offsetWidth} × ${element.offsetHeight}px`;
    case "group":
      return `gap ${pixels(style.rowGap)} · mt ${pixels(style.marginTop)}`;
    default:
      return `${pixels(style.fontSize)} · ${colorTokenOf(element)} · mt ${pixels(style.marginTop)}`;
  }
}

function measure(hero: HTMLElement, compact: boolean): readonly Outline[] {
  const origin = hero.getBoundingClientRect();
  const selector = compact ? "[data-inspect][data-inspect-compact]" : "[data-inspect]";
  return Array.from(hero.querySelectorAll<HTMLElement>(selector), (element) => {
    const { top, left, width, height } = element.getBoundingClientRect();
    return {
      name: element.dataset.inspect ?? "",
      detail: detailOf(element),
      top: top - origin.top,
      left: left - origin.left,
      width,
      height,
    };
  });
}

export interface InspectOutlinesProps {
  readonly hero: HTMLElement;
  readonly closing: boolean;
}

export default function InspectOutlines({ hero, closing }: InspectOutlinesProps) {
  const [outlines, setOutlines] = useState<readonly Outline[]>([]);
  const compact = !useMediaQuery("(min-width: 80rem)");
  const { tint } = useOrbitState();

  useEffect(() => {
    let frame = 0;
    const update = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setOutlines(measure(hero, compact)));
    };
    const observer = new ResizeObserver(update);
    observer.observe(hero);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [hero, compact, tint]);

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-20 font-mono text-[0.625rem] leading-3 transition-opacity duration-300 motion-reduce:transition-none ${closing ? "opacity-0" : ""}`}>
      {outlines.map(({ name, detail, top, left, width, height }, index) => (
        <div key={name} className="absolute animate-appear border border-dashed border-white/40 motion-reduce:animate-none" style={{ top, left, width, height, animationDelay: `${index * staggerMs}ms` }}>
          <p
            className={`absolute bg-canvas/80 px-1 whitespace-nowrap ${compact ? "bottom-full left-0" : "top-0 text-right"}`}
            style={compact ? undefined : { right: width + labelGap }}
          >
            <span className={`text-ink ${compact ? "mr-2" : "block"}`}>{`<${name}>`}</span>
            <span className="text-ink-muted">{detail}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
