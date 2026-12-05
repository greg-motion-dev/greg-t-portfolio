import { disciplineAccent, disciplineShape, type AccentColor, type BrandShape } from "@/constants";
import { orbitRings, orbitScene, type OrbitRingConfig } from "@/components/three/orbitConfig";

interface Point {
  readonly x: number;
  readonly y: number;
}

interface OrbitBody {
  readonly key: string;
  readonly position: Point;
  readonly size: number;
  readonly shape: BrandShape;
  readonly accent: AccentColor;
}

interface TrailSegment {
  readonly key: string;
  readonly path: string;
  readonly opacity: number;
  readonly accent: AccentColor;
}

const planetRadius = 0.39;
const ringScale = 1.6;
const viewWidth = 5.6;
const viewHeight = 4.4;
const pathOpacity = 0.16;
const backDepth = 0.4;
const trailSegments = 48;
const pointsPerSegment = 4;
const trailStroke = 0.02;
const pathStroke = 0.01;

const strokeClasses = {
  yellow: "stroke-brand-yellow",
  pink: "stroke-brand-pink",
  teal: "stroke-brand-teal",
} as const satisfies Record<AccentColor, string>;

const fillClasses = {
  yellow: "fill-brand-yellow",
  pink: "fill-brand-pink",
  teal: "fill-brand-teal",
} as const satisfies Record<AccentColor, string>;

const shapePaths = {
  circle: "M1,0 A1,1 0 1,1 -1,0 A1,1 0 1,1 1,0 Z",
  square: "M-0.8,-0.8 L0.8,-0.8 L0.8,0.8 L-0.8,0.8 Z",
  diamond: "M0,-1 L1,0 L0,1 L-1,0 Z",
  triangle: "M0,-0.95 L0.9,0.7 L-0.9,0.7 Z",
} as const satisfies Record<BrandShape, string>;

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.min(Math.max((value - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

function pointOnRing(ring: OrbitRingConfig, angle: number): Point {
  const rx = ring.radius * ringScale;
  const ry = rx * Math.cos((ring.tiltDeg * Math.PI) / 180);
  const x = rx * Math.cos(angle);
  const y = ry * Math.sin(angle);
  const roll = (-ring.rollDeg * Math.PI) / 180;
  return {
    x: x * Math.cos(roll) - y * Math.sin(roll),
    y: x * Math.sin(roll) + y * Math.cos(roll),
  };
}

function depthAt(angle: number): number {
  return backDepth + (1 - backDepth) * smoothstep(-1, 1, Math.sin(angle));
}

function polyline(points: readonly Point[]): string {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(4)},${point.y.toFixed(4)}`)
    .join(" ");
}

function bodyAngle(ring: OrbitRingConfig, index: number): number {
  return ring.phase + (index * 2 * Math.PI) / ring.bodyCount;
}

function ringPath(ring: OrbitRingConfig, front: boolean): string {
  const start = front ? 0 : Math.PI;
  return polyline(
    Array.from({ length: 65 }, (_, step) => pointOnRing(ring, start + (step / 64) * Math.PI)),
  );
}

const trails: readonly TrailSegment[] = orbitRings.flatMap((ring) => {
  const speed = Math.max(Math.abs(ring.speed), 0.0001);
  const direction = Math.sign(ring.speed) || 1;
  const span = speed * (orbitScene.trailHold + orbitScene.trailFade);
  const accent = disciplineAccent[ring.discipline];
  return Array.from({ length: ring.bodyCount }, (_, bodyIndex) =>
    Array.from({ length: trailSegments }, (_, segment) => {
      const from = (segment / trailSegments) * span;
      const to = ((segment + 1) / trailSegments) * span;
      const middle = (from + to) / 2;
      const angles = Array.from(
        { length: pointsPerSegment },
        (_, step) =>
          bodyAngle(ring, bodyIndex) -
          direction * (from + ((to - from) * step) / (pointsPerSegment - 1)),
      );
      const fade =
        1 -
        smoothstep(
          orbitScene.trailHold,
          orbitScene.trailHold + orbitScene.trailFade,
          middle / speed,
        );
      const middleAngle = bodyAngle(ring, bodyIndex) - direction * middle;
      return {
        key: `${ring.discipline}-${bodyIndex}-${segment}`,
        path: polyline(angles.map((angle) => pointOnRing(ring, angle))),
        opacity: orbitScene.ringOpacity * fade * depthAt(middleAngle),
        accent,
      };
    }),
  ).flat();
});

const bodies: readonly OrbitBody[] = orbitRings.flatMap((ring) =>
  Array.from({ length: ring.bodyCount }, (_, index) => ({
    key: `${ring.discipline}-${index}`,
    position: pointOnRing(ring, bodyAngle(ring, index)),
    size: ring.bodySize * 0.7,
    shape: disciplineShape[ring.discipline],
    accent: disciplineAccent[ring.discipline],
  })),
);

export default function PdfOrbit() {
  return (
    <svg
      viewBox={`${-viewWidth / 2} ${-viewHeight / 2} ${viewWidth} ${viewHeight}`}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      className="h-full w-full overflow-visible"
    >
      {orbitRings.map((ring) => (
        <g key={ring.discipline}>
          <path
            d={ringPath(ring, false)}
            fill="none"
            strokeWidth={pathStroke}
            strokeOpacity={pathOpacity * backDepth}
            className="stroke-ink"
          />
          <path
            d={ringPath(ring, true)}
            fill="none"
            strokeWidth={pathStroke}
            strokeOpacity={pathOpacity}
            className="stroke-ink"
          />
        </g>
      ))}
      {trails.map((segment) => (
        <path
          key={segment.key}
          d={segment.path}
          fill="none"
          strokeWidth={trailStroke}
          strokeLinecap="butt"
          strokeOpacity={segment.opacity.toFixed(3)}
          className={strokeClasses[segment.accent]}
        />
      ))}
      <circle r={planetRadius} fill="none" strokeWidth={0.012} className="stroke-brand-yellow" />
      {bodies.map((body) => (
        <path
          key={body.key}
          d={shapePaths[body.shape]}
          transform={`translate(${body.position.x.toFixed(3)} ${body.position.y.toFixed(3)}) scale(${body.size})`}
          className={fillClasses[body.accent]}
        />
      ))}
    </svg>
  );
}
