"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { MotionSoundLabel } from "@/constants";
import SoundIcon from "@/components/icons/SoundIcon";

export interface MotionSoundButtonProps {
  readonly label: MotionSoundLabel;
}

const soundEvents = ["play", "pause", "ended", "volumechange"] as const;

function videoBeside(button: HTMLButtonElement | null): HTMLVideoElement | null {
  return button?.closest("[data-video-frame]")?.querySelector("video") ?? null;
}

function isAudible(video: HTMLVideoElement): boolean {
  return !video.paused && !video.muted && video.volume > 0;
}

function playWithSound(video: HTMLVideoElement): void {
  for (const other of document.querySelectorAll("video")) {
    if (other !== video && !other.muted) {
      other.pause();
    }
  }
  video.muted = false;
  if (video.volume === 0) {
    video.volume = 1;
  }
  video.play().catch(() => undefined);
}

export default function MotionSoundButton({ label }: MotionSoundButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [audible, setAudible] = useState(false);
  const [previewing, setPreviewing] = useState(false);

  useEffect(() => {
    const video = videoBeside(buttonRef.current);
    if (video === null) {
      return;
    }
    const syncAudible = () => setAudible(isAudible(video));
    for (const name of soundEvents) {
      video.addEventListener(name, syncAudible);
    }
    return () => {
      for (const name of soundEvents) {
        video.removeEventListener(name, syncAudible);
      }
    };
  }, []);

  const handleClick = () => {
    const video = videoBeside(buttonRef.current);
    if (video === null) {
      return;
    }
    setPreviewing(false);
    if (isAudible(video)) {
      video.muted = true;
      return;
    }
    playWithSound(video);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    setPreviewing(event.pointerType === "mouse");
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={() => setPreviewing(false)}
      className="focus-ring absolute top-3 right-3 inline-flex cursor-pointer items-center gap-2 bg-canvas/80 px-2.5 py-1.5 font-mono text-[11px] tracking-widest text-ink uppercase transition-colors hover:bg-ink hover:text-canvas motion-reduce:transition-none"
    >
      <SoundIcon
        audible={audible !== previewing}
        animated={previewing && !audible}
        className="size-3.5 text-brand-pink"
      />
      {audible ? label.turnOff : label.turnOn}
    </button>
  );
}
