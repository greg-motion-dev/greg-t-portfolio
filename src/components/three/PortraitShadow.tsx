"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PlaneGeometry, type Mesh, type ShaderMaterial } from "three";
import type { AccentColor } from "@/constants";
import type { BrandColors } from "@/hooks/useBrandColors";
import { createPortraitShadowMaterial } from "@/shaders/portraitShadow";
import { orbitScene, portraitEdgeRadius, portraitRadius } from "./orbitConfig";

const shadowRenderOrder = 10;
const restingPulseTime = orbitScene.glowPulsePeriod / 2;

export interface PortraitShadowProps {
  readonly colors: BrandColors;
  readonly accent: AccentColor;
  readonly animate: boolean;
}

export default function PortraitShadow({ colors, accent, animate }: PortraitShadowProps) {
  const glowColor = colors[accent];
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
        glowColor,
        glowWidth: portraitRadius() * orbitScene.glowWidth,
        glowStrength: orbitScene.glowStrength,
        glowPulseMin: orbitScene.glowPulseMin,
        glowPulsePeriod: orbitScene.glowPulsePeriod,
      }),
    };
  }, [glowColor]);

  useEffect(
    () => () => {
      resources.geometry.dispose();
      resources.material.dispose();
    },
    [resources],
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
