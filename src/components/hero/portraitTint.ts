import type { AccentColor } from "@/constants";
import { accentBgClasses } from "@/components/ui/accentClasses";

export function portraitFilterClasses(tint: AccentColor): string {
  return `transition-[filter] duration-400 motion-reduce:transition-none ${tint === "yellow" ? "brightness-100 grayscale-0" : "brightness-135 grayscale"}`;
}

export function portraitOverlayClasses(tint: AccentColor): string {
  return `mix-blend-multiply transition-colors duration-400 motion-reduce:transition-none ${tint === "yellow" ? "bg-white" : accentBgClasses[tint]}`;
}
