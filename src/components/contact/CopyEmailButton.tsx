"use client";

import { useCopyStatus, type CopyStatus } from "@/hooks/useCopyStatus";

export interface CopyEmailButtonProps {
  readonly email: string;
  readonly label: string;
  readonly copiedLabel: string;
  readonly failedLabel: string;
}

const statusClasses = {
  idle: "border-white/20 text-ink hover:border-ink",
  copied: "border-brand-yellow text-brand-yellow",
  failed: "border-brand-pink text-brand-pink",
} as const satisfies Record<CopyStatus, string>;

export default function CopyEmailButton({
  email,
  label,
  copiedLabel,
  failedLabel,
}: CopyEmailButtonProps) {
  const { status, copy } = useCopyStatus();

  const statusLabels = {
    idle: label,
    copied: copiedLabel,
    failed: failedLabel,
  } as const satisfies Record<CopyStatus, string>;

  return (
    <button
      type="button"
      onClick={() => void copy(email)}
      className={`focus-ring min-w-36 border px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors motion-reduce:transition-none ${statusClasses[status]}`}
    >
      <span aria-live="polite">{statusLabels[status]}</span>
    </button>
  );
}
