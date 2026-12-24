import { useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

export interface CopyStatusControl {
  readonly status: CopyStatus;
  readonly copy: (text: string) => Promise<void>;
}

const resetDelayMs = 2000;

export function useCopyStatus(): CopyStatusControl {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const copy = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => setStatus("idle"), resetDelayMs);
  };

  return { status, copy };
}
