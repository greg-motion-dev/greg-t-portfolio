"use client";

import { useEffect, useRef, useState, type ReactNode, type UIEvent } from "react";
import ArrowDownIcon from "@/components/icons/ArrowDownIcon";

export interface GalleryScrollAreaProps {
  readonly label: string;
  readonly children: ReactNode;
}

const SCROLL_THRESHOLD = 8;

const hintVisibilityClasses = {
  visible: "opacity-100",
  hidden: "opacity-0",
} as const;

export default function GalleryScrollArea({ label, children }: GalleryScrollAreaProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const hintVisible = overflows && !hasScrolled;

  useEffect(() => {
    const area = areaRef.current;
    if (area === null) {
      return;
    }
    const observer = new ResizeObserver(() => {
      setOverflows(area.scrollHeight - area.clientHeight > SCROLL_THRESHOLD);
    });
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    if (event.currentTarget.scrollTop > SCROLL_THRESHOLD) {
      setHasScrolled(true);
    }
  };

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        ref={areaRef}
        tabIndex={0}
        aria-label={label}
        onScroll={handleScroll}
        className="focus-ring min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain"
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-6 flex justify-center transition-opacity duration-500 max-lg:hidden motion-reduce:transition-none ${hintVisibilityClasses[hintVisible ? "visible" : "hidden"]}`}
      >
        <span className="flex size-12 animate-scroll-hint items-center justify-center border border-white/20 bg-canvas text-brand-yellow motion-reduce:animate-none">
          <ArrowDownIcon className="size-5" />
        </span>
      </div>
    </div>
  );
}
