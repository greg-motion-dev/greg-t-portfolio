"use client";

import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { disciplineAccent, disciplineShape, workFilterOrder, type WorkFilter } from "@/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { accentTextClasses } from "@/components/ui/accentClasses";

export interface WorkFilterView {
  readonly filter: WorkFilter;
  readonly label: string;
  readonly count: number;
}

export interface WorkLineupProps {
  readonly headingId: string;
  readonly title: string;
  readonly filterAriaLabel: string;
  readonly resultsLabel: string;
  readonly overlapNote: string;
  readonly views: readonly WorkFilterView[];
  readonly children: ReactNode;
}

const defaultFilter: WorkFilter = "featured";
const filterParam = "work";
const filterChangeEvent = "work-filter-change";
const twoColumnCtaSpans = [2, 1] as const;
const threeColumnCtaSpans = [3, 2, 1] as const;

function isWorkFilter(value: string | null): value is WorkFilter {
  return workFilterOrder.some((filter) => filter === value);
}

function readFilterFromUrl(): WorkFilter {
  const value = new URLSearchParams(window.location.search).get(filterParam);
  return isWorkFilter(value) ? value : defaultFilter;
}

function writeFilterToUrl(filter: WorkFilter): void {
  const url = new URL(window.location.href);
  if (filter === defaultFilter) {
    url.searchParams.delete(filterParam);
  } else {
    url.searchParams.set(filterParam, filter);
  }
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(filterChangeEvent));
}

function selectFilter(filter: WorkFilter): void {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("startViewTransition" in document)) {
    writeFilterToUrl(filter);
    return;
  }
  document.startViewTransition(() => {
    flushSync(() => writeFilterToUrl(filter));
  });
}

function subscribeToFilter(onChange: () => void): () => void {
  window.addEventListener(filterChangeEvent, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(filterChangeEvent, onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function readServerFilter(): WorkFilter {
  return defaultFilter;
}

function ctaSpanStyle(count: number): CSSProperties {
  return {
    "--work-cta-md": twoColumnCtaSpans[count % 2],
    "--work-cta-xl": threeColumnCtaSpans[count % 3],
  } as CSSProperties;
}

export default function WorkLineup({
  headingId,
  title,
  filterAriaLabel,
  resultsLabel,
  overlapNote,
  views,
  children,
}: WorkLineupProps) {
  const activeFilter = useSyncExternalStore(subscribeToFilter, readFilterFromUrl, readServerFilter);
  const activeView = views.find((view) => view.filter === activeFilter) ?? views[0];
  const activeCount = activeView?.count ?? 0;

  return (
    <>
      <div className="mx-auto flex max-w-frame flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <SectionHeading id={headingId} title={title} count={activeCount} />
        <div
          role="group"
          aria-label={filterAriaLabel}
          className="flex flex-wrap gap-x-6 gap-y-2 max-md:-mx-5 max-md:w-[calc(100%+2.5rem)] max-md:flex-nowrap max-md:overflow-x-auto max-md:px-5 max-md:py-2 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden"
        >
          {views.map((view) => {
            const isDiscipline = view.filter !== "featured" && view.filter !== "all";
            return (
              <button
                key={view.filter}
                type="button"
                aria-pressed={view.filter === activeFilter}
                onClick={() => selectFilter(view.filter)}
                className="focus-ring inline-flex shrink-0 items-center gap-2 border-b-2 border-transparent py-1.5 font-mono text-xs tracking-widest whitespace-nowrap text-ink-muted uppercase transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink motion-reduce:transition-none"
              >
                {isDiscipline ? (
                  <ShapeMarker
                    shape={disciplineShape[view.filter]}
                    className={`size-2.5 ${accentTextClasses[disciplineAccent[view.filter]]}`}
                  />
                ) : null}
                {view.label}
                <span className="tabular-nums">({view.count})</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-frame px-5 text-right font-mono text-xs text-ink-muted max-md:text-left md:px-10">
        {overlapNote}
      </p>
      <p className="sr-only" aria-live="polite">
        {activeCount} {resultsLabel}
      </p>
      <div data-work-filter={activeFilter} style={ctaSpanStyle(activeCount)}>
        {children}
      </div>
    </>
  );
}
