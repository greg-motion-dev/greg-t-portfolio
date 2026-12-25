"use client";

import { Suspense, useRef, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
import type { AccentColor } from "@/constants";
import type { PortraitMorph } from "@/components/hero/portraitMorph";
import { useBrandColors } from "@/hooks/useBrandColors";
import OrbitInteraction from "./OrbitInteraction";
import OrbitRing from "./OrbitRing";
import PortraitOccluder from "./PortraitOccluder";
import PortraitShadow from "./PortraitShadow";
import Starfield from "./Starfield";
import {
  orbitScene,
  layoutRingScale,
  ringRadiusScale,
  ringsForTint,
  type OrbitLayout,
} from "./orbitConfig";

export interface OrbitalCanvasProps {
  readonly animate: boolean;
  readonly interactive: boolean;
  readonly active: boolean;
  readonly layout: OrbitLayout;
  readonly tint: AccentColor;
  readonly speed: number;
  readonly shapeSize: number;
  readonly stars: number;
  readonly tintSeconds: number;
  readonly portraitMorph: RefObject<PortraitMorph>;
  readonly hinting: boolean;
  readonly onNudge: (amount: number) => void;
  readonly onReady: () => void;
  readonly onFirstInteraction: () => void;
}

interface IntroGroupProps {
  readonly animate: boolean;
  readonly hinting: boolean;
  readonly onNudge: (amount: number) => void;
  readonly children: ReactNode;
}

const nudgeAmplitude = (orbitScene.nudgeAngleDeg * Math.PI) / 180;

function nudgeAmount(elapsed: number, hintedUntil: number): number {
  const start = orbitScene.nudgeStarts.find(
    (candidate, index) =>
      elapsed > candidate &&
      elapsed < candidate + orbitScene.nudgeDuration &&
      (index === 0 || candidate <= hintedUntil),
  );
  if (start === undefined) {
    return 0;
  }
  const progress = (elapsed - start) / orbitScene.nudgeDuration;
  const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
  return Math.sin(Math.PI * eased);
}

function IntroGroup({ animate, hinting, onNudge, children }: IntroGroupProps) {
  const groupRef = useRef<Group>(null);
  const hintedUntilRef = useRef(0);

  useFrame((state) => {
    const group = groupRef.current;
    if (group === null) {
      return;
    }
    const progress = animate ? Math.min(state.clock.elapsedTime / orbitScene.introDuration, 1) : 1;
    const eased = 1 - (1 - progress) ** 3;
    group.scale.setScalar(orbitScene.introStartScale + (1 - orbitScene.introStartScale) * eased);
    if (hinting) {
      hintedUntilRef.current = state.clock.elapsedTime;
    }
    const nudge = animate ? nudgeAmount(state.clock.elapsedTime, hintedUntilRef.current) : 0;
    group.rotation.y = nudgeAmplitude * nudge;
    onNudge(nudge);
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function OrbitalCanvas({
  animate,
  interactive,
  active,
  layout,
  tint,
  speed,
  shapeSize,
  stars,
  tintSeconds,
  portraitMorph,
  hinting,
  onNudge,
  onReady,
  onFirstInteraction,
}: OrbitalCanvasProps) {
  const colors = useBrandColors();

  if (colors === null) {
    return null;
  }

  const frameloop = !active ? "never" : animate ? "always" : "demand";

  return (
    <Canvas
      flat
      dpr={[1, 2]}
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, orbitScene.cameraDistance], fov: orbitScene.fov }}
      onCreated={onReady}
    >
      <Suspense fallback={null}>
        <Starfield count={stars} animate={animate} glintTint={colors.yellow} />
        <PortraitOccluder morph={portraitMorph} />
        <PortraitShadow glowColor={colors[tint]} tintSeconds={tintSeconds} morph={portraitMorph} animate={animate} />
        <group scale={layoutRingScale(layout)}>
          <IntroGroup animate={animate} hinting={hinting} onNudge={onNudge}>
            {ringsForTint(tint).map((ring) => (
              <OrbitRing
                key={ring.discipline}
                ring={ring}
                radiusScale={ringRadiusScale(ring, layout)}
                speed={speed}
                shapeSize={shapeSize}
                colors={colors}
                animate={animate}
              />
            ))}
          </IntroGroup>
        </group>
        {interactive ? (
          <OrbitInteraction returnToRest={animate} onFirstInteraction={onFirstInteraction} />
        ) : null}
      </Suspense>
    </Canvas>
  );
}
