"use client";

import type { MouseEvent } from "react";
import SoundIcon from "@/components/icons/SoundIcon";

export interface MotionSoundButtonProps {
  readonly label: string;
}

function playWithSound(event: MouseEvent<HTMLButtonElement>) {
  const video = event.currentTarget.closest("[data-video-frame]")?.querySelector("video");
  if (video === null || video === undefined) {
    return;
  }
  for (const other of document.querySelectorAll("video")) {
    if (other !== video && !other.muted) {
      other.pause();
    }
  }
  video.muted = false;
  video.play().catch(() => undefined);
}

export default function MotionSoundButton({ label }: MotionSoundButtonProps) {
  return (
    <button
      type="button"
      onClick={playWithSound}
      className="focus-ring absolute top-3 right-3 inline-flex cursor-pointer items-center gap-2 bg-canvas/80 px-2.5 py-1.5 font-mono text-[11px] tracking-widest text-ink uppercase transition-colors hover:bg-canvas motion-reduce:transition-none"
    >
      <SoundIcon className="size-3.5 text-brand-pink" />
      {label}
    </button>
  );
}
