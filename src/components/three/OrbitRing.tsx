"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BoxGeometry,
  OctahedronGeometry,
  TetrahedronGeometry,
  TorusGeometry,
  type BufferGeometry,
  type Group,
  type Mesh,
  type ShaderMaterial,
} from "three";
import { disciplineAccent, disciplineShape, type DisciplineShape } from "@/constants";
import type { BrandColors } from "@/hooks/useBrandColors";
import { createFresnelMaterial } from "@/shaders/fresnel";
import { createOrbitTrail, orbitTrailMaxBodies } from "@/shaders/orbitTrail";
import { orbitScene, type OrbitRingConfig } from "./orbitConfig";

export interface OrbitRingProps {
  readonly ring: OrbitRingConfig;
  readonly radiusScale: number;
  readonly speed: number;
  readonly shapeSize: number;
  readonly colors: BrandColors;
  readonly animate: boolean;
}

interface OrbitPlacement {
  radius: number;
  tilt: number;
  roll: number;
  speed: number;
  phase: number;
  bodyCount: number;
  bodySize: number;
}

const bodyGeometryFactories = {
  square: () => new BoxGeometry(1, 1, 1),
  diamond: () => new OctahedronGeometry(0.72),
  triangle: () => new TetrahedronGeometry(0.8),
} as const satisfies Record<DisciplineShape, () => BufferGeometry>;

const fullTurn = Math.PI * 2;
const degreesToRadians = (degrees: number): number => (degrees * Math.PI) / 180;

function placementOf(ring: OrbitRingConfig, radiusScale: number): OrbitPlacement {
  return {
    radius: ring.radius * radiusScale,
    tilt: degreesToRadians(ring.tiltDeg),
    roll: degreesToRadians(ring.rollDeg),
    speed: ring.speed,
    phase: ring.phase,
    bodyCount: ring.bodyCount,
    bodySize: ring.bodySize * radiusScale,
  };
}

export default function OrbitRing({ ring, radiusScale, speed, shapeSize, colors, animate }: OrbitRingProps) {
  const [initialPlacement] = useState(() => placementOf(ring, radiusScale));
  const placementRef = useRef<OrbitPlacement>({ ...initialPlacement });
  const travelRef = useRef(0);
  const groupRef = useRef<Group>(null);
  const bodyRefs = useRef<(Mesh | null)[]>([]);
  const ringRef = useRef<Mesh<TorusGeometry, ShaderMaterial>>(null);
  const invalidate = useThree((state) => state.invalidate);
  const color = colors[disciplineAccent[ring.discipline]];

  const resources = useMemo(
    () => ({
      ringGeometry: new TorusGeometry(1, orbitScene.ringTube, 8, 256),
      ringTrail: createOrbitTrail({
        color,
        opacity: orbitScene.ringOpacity,
        pathOpacity: orbitScene.pathOpacity,
        phase: initialPlacement.phase,
        speed: initialPlacement.speed,
        bodyCount: initialPlacement.bodyCount,
        hold: orbitScene.trailHold,
        fade: orbitScene.trailFade,
        radius: initialPlacement.radius,
        depthFade: orbitScene.pathDepthFade,
      }),
      bodyGeometry: bodyGeometryFactories[disciplineShape[ring.discipline]](),
      bodyMaterial: createFresnelMaterial(color),
    }),
    [color, ring.discipline, initialPlacement],
  );

  useEffect(
    () => () => {
      resources.ringGeometry.dispose();
      resources.ringTrail.material.dispose();
      resources.bodyGeometry.dispose();
      resources.bodyMaterial.dispose();
    },
    [resources],
  );

  useEffect(() => invalidate(), [shapeSize, invalidate]);

  useGSAP(
    () => {
      gsap.to(placementRef.current, {
        ...placementOf(ring, radiusScale),
        duration: animate ? orbitScene.ringSwapDuration : 0,
        ease: "sine.inOut",
        overwrite: true,
        onComplete: () => invalidate(),
      });
    },
    { dependencies: [ring.radius, ring.discipline, radiusScale, animate, invalidate] },
  );

  useFrame((state, delta) => {
    const placement = placementRef.current;
    const time = animate ? state.clock.elapsedTime : 0;
    if (animate) {
      travelRef.current += delta * placement.speed * speed;
    }
    const leadAngle = placement.phase + travelRef.current;
    groupRef.current?.rotation.set(placement.tilt, 0, placement.roll);
    const uniforms = ringRef.current?.material.uniforms;
    if (uniforms?.uPhase && uniforms.uSpeed && uniforms.uBodyCount && uniforms.uRadius) {
      uniforms.uPhase.value = leadAngle;
      uniforms.uSpeed.value = placement.speed * speed;
      uniforms.uBodyCount.value = placement.bodyCount;
      uniforms.uRadius.value = placement.radius;
    }
    bodyRefs.current.forEach((body, index) => {
      if (body === null) {
        return;
      }
      const presence = Math.min(Math.max(placement.bodyCount - index, 0), 1);
      const angle = leadAngle + (index * fullTurn) / placement.bodyCount;
      body.visible = presence > 0;
      body.scale.setScalar(Math.max(placement.bodySize * shapeSize * presence, 0.0001));
      body.position.set(Math.cos(angle) * placement.radius, Math.sin(angle) * placement.radius, 0);
      body.rotation.set(
        index + time * orbitScene.bodySpin,
        index * 0.5 + time * orbitScene.bodySpin * 0.7,
        0,
      );
    });
  });

  return (
    <group ref={groupRef} rotation={[initialPlacement.tilt, 0, initialPlacement.roll, "ZYX"]}>
      <mesh ref={ringRef} geometry={resources.ringGeometry} material={resources.ringTrail.material} />
      {Array.from({ length: orbitTrailMaxBodies }, (_, index) => (
        <mesh
          key={index}
          ref={(body) => {
            bodyRefs.current[index] = body;
          }}
          geometry={resources.bodyGeometry}
          material={resources.bodyMaterial}
        />
      ))}
    </group>
  );
}
