"use client";

import { useEffect, useState, type ReactNode } from "react";

export interface NavShellProps {
  readonly children: ReactNode;
}

export default function NavShell({ children }: NavShellProps) {
  const [canvasInView, setCanvasInView] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          visible.add(target);
        } else {
          visible.delete(target);
        }
      });
      setCanvasInView(visible.size > 0);
    });
    const canvases = document.querySelectorAll("[data-live-canvas]");
    canvases.forEach((canvas) => observer.observe(canvas));
    const frame = requestAnimationFrame(() => setCanvasInView(canvases.length > 0));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 transition-colors duration-300 [view-transition-name:site-nav] motion-reduce:transition-none ${canvasInView ? "bg-canvas/90" : "glass"}`}
    >
      {children}
    </header>
  );
}
