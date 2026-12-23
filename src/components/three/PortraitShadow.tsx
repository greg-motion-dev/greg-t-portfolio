"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useFrame, useThree } from "@react-three/fiber";
import { Color, PlaneGeometry, type Mesh, type ShaderMaterial } from "three";
import { portraitPolygons, type PortraitMorph } from "@/components/hero/portraitMorph";
import { createPortraitShadowMaterial } from "@/shaders/portraitShadow";
import { orbitScene, portraitEdgeRadius, portraitRadius } from "./orbitConfig";

const shadowRenderOrder = 10;
const restingPulseTime = orbitScene.glowPulsePeriod / 2;

export interface PortraitShadowProps {
  readonly glowColor: string;
  readonly tintSeconds: number;
  readonly morph: RefObject<PortraitMorph>;
  readonly animate: boolean;
}

export default function PortraitShadow({ glowColor, tintSeconds, morph, animate }: PortraitShadowProps) {
  const invalidate = useThree((state) => state.invalidate);
  const [initialGlowColor] = useState(glowColor);
  const meshRef = useRef<Mesh<PlaneGeometry, ShaderMaterial>>(null);

  const resources = useMemo(() => {
    const innerRadius = portraitEdgeRadius();
    const outerRadius = portraitRadius() * orbitScene.shadowSpread;
    return {
      geometry: new PlaneGeometry(outerRadius * 2, outerRadius * 2),
      material: createPortraitShadowMaterial({
        innerRadius,
        outerRadius,
        strength: orbitScene.shadowStrength,
        glowColor: initialGlowColor,
        glowWidth: portraitRadius() * orbitScene.glowWidth,
        glowStrength: orbitScene.glowStrength,
        glowPulseMin: orbitScene.glowPulseMin,
        glowPulsePeriod: orbitScene.glowPulsePeriod,
      }),
    };
  }, [initialGlowColor]);

  useEffect(
    () => () => {
      resources.geometry.dispose();
      resources.material.dispose();
    },
    [resources],
  );

  useGSAP(
    () => {
      const glow: unknown = meshRef.current?.material.uniforms.uGlowColor?.value;
      if (!(glow instanceof Color)) {
        return;
      }
      const { r, g, b } = new Color(glowColor);
      gsap.to(glow, { r, g, b, duration: animate ? tintSeconds : 0, ease: "sine.inOut", onComplete: () => invalidate() });
    },
    { dependencies: [glowColor, tintSeconds, animate, invalidate] },
  );

  useFrame((state) => {
    const mesh = meshRef.current;
    if (mesh === null) {
      return;
    }
    mesh.quaternion.copy(state.camera.quaternion);
    const timeUniform = mesh.material.uniforms.uTime;
    if (timeUniform !== undefined) {
      timeUniform.value = animate ? state.clock.elapsedTime : restingPulseTime;
    }
    const { uSides, uTurn, uReach, uMorph } = mesh.material.uniforms;
    if (uSides && uTurn && uReach && uMorph) {
      const { shape, progress } = morph.current;
      const { sides, turn, reach } = portraitPolygons[shape];
      uSides.value = sides;
      uTurn.value = turn;
      uReach.value = reach;
      uMorph.value = progress;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={resources.geometry}
      material={resources.material}
      renderOrder={shadowRenderOrder}
    />
  );
}
