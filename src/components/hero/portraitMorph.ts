import type { DisciplineShape } from "@/constants";

export interface PortraitPolygon {
  readonly sides: number;
  readonly turn: number;
  readonly reach: number;
}

export interface PortraitMorph {
  shape: DisciplineShape;
  progress: number;
}

export const portraitPolygons = {
  square: { sides: 4, turn: Math.PI / 4, reach: 1.25 },
  diamond: { sides: 4, turn: 0, reach: 1.25 },
  triangle: { sides: 3, turn: Math.PI / 2, reach: 1.55 },
} as const satisfies Record<DisciplineShape, PortraitPolygon>;

const outlinePoints = 96;
const fullTurn = Math.PI * 2;

function polygonRadius({ sides, turn, reach }: PortraitPolygon, angle: number): number {
  const sector = fullTurn / sides;
  const offset = (((angle - turn) % sector) + sector) % sector;
  return (reach * Math.cos(sector / 2)) / Math.cos(offset - sector / 2);
}

export function portraitClipPath({ shape, progress }: PortraitMorph): string {
  const points = Array.from({ length: outlinePoints }, (_, index) => {
    const angle = (index * fullTurn) / outlinePoints;
    const radius = 1 + (polygonRadius(portraitPolygons[shape], angle) - 1) * progress;
    const x = 50 + 50 * radius * Math.cos(angle);
    const y = 50 - 50 * radius * Math.sin(angle);
    return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
  });
  return `polygon(${points.join(",")})`;
}
