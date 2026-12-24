"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FocusEvent, type PointerEvent } from "react";
import type { AccentColor, ElectricityContent, ElectricityIconName } from "@/constants";
import BoltIcon from "@/components/icons/BoltIcon";
import ChevronDownIcon from "@/components/icons/ChevronDownIcon";
import ElectricityIcon from "@/components/icons/ElectricityIcon";
import { accentTextClasses } from "@/components/ui/accentClasses";
import type { ElectricityGroup } from "@/lib/electricityMix";

type PanelState = "closed" | "peek" | "pinned";

export interface ElectricityRegionView {
  readonly geo: string;
  readonly label: string;
  readonly summary: string;
  readonly groups: readonly ElectricityGroup[];
}

export interface ElectricityRingProps {
  readonly regions: readonly ElectricityRegionView[];
  readonly accessed: string;
  readonly content: ElectricityContent;
}

interface RingArc {
  readonly accent: AccentColor;
  readonly icon: ElectricityIconName;
  readonly length: number;
  readonly start: number;
}

const closeDelayMs = 250;
const resetDelayMs = 500;
const arcGap = 0.8;
const minIconPercent = 5;
const linkClasses = "focus-ring underline decoration-white/30 underline-offset-4 transition-colors hover:text-ink";

const panelClasses = {
  open: "pointer-events-auto visible translate-y-0 opacity-100",
  closed: "pointer-events-none invisible -translate-y-3 opacity-0",
} as const;

function formatPercent(percent: number): string {
  return `${percent.toFixed(1)}%`;
}

function arcsOf(groups: readonly ElectricityGroup[]): readonly RingArc[] {
  return groups.map(({ accent, icon, percent }, index) => ({
    accent,
    icon,
    length: percent,
    start: groups.slice(0, index).reduce((sum, group) => sum + group.percent, 0),
  }));
}

function accentAtPointer(event: PointerEvent<SVGCircleElement>, arcs: readonly RingArc[]): AccentColor | null {
  const box = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - (box.left + box.width / 2);
  const y = event.clientY - (box.top + box.height / 2);
  const percent = ((Math.atan2(x, -y) / (Math.PI * 2) + 1) % 1) * 100;
  return arcs.find(({ start, length }) => percent >= start && percent < start + length)?.accent ?? null;
}

export default function ElectricityRing({ regions, accessed, content }: ElectricityRingProps) {
  const defaultGeo = regions[0]?.geo;
  const [geo, setGeo] = useState<string | undefined>(defaultGeo);
  const [hovered, setHovered] = useState<AccentColor | null>(null);
  const [selected, setSelected] = useState<AccentColor | null>(null);
  const region = regions.find((item) => item.geo === geo);
  const panelId = useId();
  const titleId = useId();
  const selectId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [panel, setPanel] = useState<PanelState>("closed");
  const open = panel !== "closed";
  const active = open ? (hovered ?? selected) : null;

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    setPanel((current) => (current === "closed" ? "peek" : current));
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      if (rootRef.current?.querySelector(":focus-visible")) return;
      setPanel((current) => (current === "peek" ? "closed" : current));
    }, closeDelayMs);
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>): void => {
    if (event.target.matches(":focus-visible")) {
      setPanel((current) => (current === "closed" ? "peek" : current));
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>): void => {
    if (event.relatedTarget !== null && !event.currentTarget.contains(event.relatedTarget)) {
      setPanel("closed");
    }
  };

  const pinPanel = (): void => setPanel("pinned");

  const handleRegionChange = (event: ChangeEvent<HTMLSelectElement>): void => setGeo(event.currentTarget.value);

  const togglePanel = (): void => setPanel((current) => (current === "pinned" ? "closed" : "pinned"));

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: globalThis.KeyboardEvent): void => {
      if (event.key === "Escape") setPanel("closed");
    };
    const closeOutside = (event: globalThis.PointerEvent): void => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setPanel("closed");
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => {
      setGeo(defaultGeo);
      setHovered(null);
      setSelected(null);
    }, resetDelayMs);
    return () => clearTimeout(timer);
  }, [open, defaultGeo]);

  if (region === undefined) return null;

  const arcs = arcsOf(region.groups);

  return (
    <div
      ref={rootRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="absolute -inset-3 -rotate-90 overflow-visible md:-inset-4">
        <circle cx="50" cy="50" r="49" strokeWidth="1.5" className="stroke-white/20" />
        {arcs.map(({ accent, length, start }) => (
          <g
            key={accent}
            className={active === accent ? "animate-ring-pulse [stroke-width:2.5] motion-reduce:animate-none" : "[stroke-width:1.5]"}
          >
            <circle
              cx="50"
              cy="50"
              r="49"
              stroke="currentColor"
              pathLength="100"
              style={{ strokeDasharray: `${Math.max(length - arcGap, 0)} 100`, strokeDashoffset: -start }}
              className={`animate-ring-draw transition-[stroke-dasharray,stroke-dashoffset,color] duration-800 ease-appear motion-reduce:animate-none motion-reduce:transition-none ${active === null || active === accent ? accentTextClasses[accent] : "text-white/25"}`}
            />
          </g>
        ))}
        <circle
          cx="50"
          cy="50"
          r="47"
          strokeWidth="12"
          stroke="transparent"
          onClick={togglePanel}
          onPointerMove={(event) => setHovered(accentAtPointer(event, arcs))}
          onPointerLeave={() => setHovered(null)}
          className="[pointer-events:stroke] cursor-pointer"
        />
      </svg>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-3 transition-opacity duration-500 ease-appear motion-reduce:transition-none md:-inset-4 ${open ? "opacity-100" : "opacity-0"}`}
      >
        {arcs.map(({ accent, icon, length, start }) => {
          const angle = (start + length / 2) * 3.6;
          return (
            <div
              key={accent}
              style={{ rotate: `${angle}deg` }}
              className={`absolute inset-0 transition-[rotate,opacity] duration-800 ease-appear motion-reduce:transition-none ${length < minIconPercent ? "opacity-0" : ""}`}
            >
              <span
                style={{ rotate: `${-angle}deg` }}
                className={`absolute top-[1%] left-1/2 flex size-6 -translate-1/2 items-center justify-center rounded-full bg-canvas transition-[rotate,color] duration-800 ease-appear motion-reduce:transition-none ${active === null || active === accent ? accentTextClasses[accent] : "text-ink-muted"}`}
              >
                <ElectricityIcon name={icon} className="size-3.5" />
              </span>
            </div>
          );
        })}
      </div>
      <div className="absolute top-full left-1/2 z-20 mt-5 w-max max-w-[calc(100vw-2.5rem)] -translate-x-1/2 animate-appear motion-reduce:animate-none md:mt-7">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={togglePanel}
          className="focus-ring pointer-events-auto flex h-8 items-center gap-2 border border-white/10 bg-canvas px-3 font-mono text-xs whitespace-nowrap text-ink-muted transition-colors hover:border-white/40 hover:text-ink aria-expanded:border-white/40 aria-expanded:text-ink motion-reduce:transition-none"
        >
          <BoltIcon className="size-3.5 text-brand-yellow" />
          {content.buttonLabel}
        </button>
        <div
          id={panelId}
          role="group"
          aria-labelledby={titleId}
          onPointerDown={pinPanel}
          className={`absolute top-full left-1/2 mt-2 w-80 max-w-[calc(100vw-2.5rem)] -translate-x-1/2 border border-white/20 bg-canvas p-5 text-left font-mono text-xs text-ink-muted transition-[opacity,translate,visibility] duration-500 ease-appear motion-reduce:transition-none md:w-[42rem] ${panelClasses[open ? "open" : "closed"]}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p id={titleId} className="font-sans text-base font-bold text-ink">
              {content.panelTitle}
            </p>
            <label htmlFor={selectId} className="sr-only">
              {content.regionLabel}
            </label>
            <div className="relative max-md:w-full">
              <select
                id={selectId}
                value={region.geo}
                onChange={handleRegionChange}
                className="focus-ring h-9 cursor-pointer appearance-none border border-white/20 bg-surface pr-9 pl-3 text-base text-ink transition-colors hover:border-ink w-full md:text-xs"
              >
                {regions.map((item) => (
                  <option key={item.geo} value={item.geo}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-ink" />
            </div>
          </div>
          <p aria-live="polite" className="mt-3 md:mt-1">
            {region.summary}
          </p>
          <div className="mt-4 grid gap-x-8 gap-y-4 md:grid-cols-3">
            {region.groups.map((group) => (
              <div
                key={group.accent}
                onPointerEnter={() => setHovered(group.accent)}
                onPointerLeave={() => setHovered(null)}
                className={`-m-2 p-2 transition-colors duration-300 motion-reduce:transition-none ${active === group.accent ? "bg-white/10" : ""}`}
              >
                <button
                  type="button"
                  aria-pressed={selected === group.accent}
                  onClick={() => setSelected((current) => (current === group.accent ? null : group.accent))}
                  className="focus-ring flex w-full items-center gap-2 border-b border-white/10 pb-1.5 text-left font-bold text-ink"
                >
                  <ElectricityIcon name={group.icon} className={`size-4 shrink-0 ${accentTextClasses[group.accent]}`} />
                  <span>{group.label}</span>
                  <span className="ml-auto tabular-nums">{formatPercent(group.percent)}</span>
                </button>
                <ul className="mt-2 flex flex-col gap-1">
                  {group.rows.map((row) => (
                    <li key={row.label} className="flex justify-between gap-3">
                      <span>{row.label}</span>
                      <span className="text-ink tabular-nums">{formatPercent(row.percent)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-white/10 pt-3">{content.note}</p>
          <p className="mt-2">
            {content.creditLead}{" "}
            <a href={content.credit.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              {content.credit.label}
            </a>
            {`, ${accessed}`}
          </p>
        </div>
      </div>
    </div>
  );
}
