import { useSyncExternalStore } from "react";
import type { AccentColor } from "@/constants";

export type BrandColors = Readonly<Record<AccentColor, string>>;

const brandColorVariables = {
  yellow: "--color-brand-yellow",
  pink: "--color-brand-pink",
  teal: "--color-brand-teal",
} as const satisfies Record<AccentColor, string>;

const srgbPattern = /^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)/;

let cachedColors: BrandColors | null = null;

function channelToHex(channel: string): string {
  const value = Math.round(Number.parseFloat(channel) * 255);
  return Math.min(255, Math.max(0, value)).toString(16).padStart(2, "0");
}

function readHexColor(probe: HTMLElement, variable: string): string | null {
  probe.style.color = `color-mix(in srgb, var(${variable}), var(${variable}))`;
  const channels = srgbPattern.exec(getComputedStyle(probe).color)?.slice(1);
  return channels === undefined ? null : `#${channels.map(channelToHex).join("")}`;
}

function readBrandColors(): BrandColors | null {
  if (cachedColors !== null) {
    return cachedColors;
  }
  const probe = document.createElement("span");
  probe.hidden = true;
  document.body.append(probe);
  const yellow = readHexColor(probe, brandColorVariables.yellow);
  const pink = readHexColor(probe, brandColorVariables.pink);
  const teal = readHexColor(probe, brandColorVariables.teal);
  probe.remove();
  if (yellow === null || pink === null || teal === null) {
    return null;
  }
  cachedColors = { yellow, pink, teal };
  return cachedColors;
}

const subscribe = (): (() => void) => () => {};
const getServerSnapshot = (): BrandColors | null => null;

export function useBrandColors(): BrandColors | null {
  return useSyncExternalStore(subscribe, readBrandColors, getServerSnapshot);
}
