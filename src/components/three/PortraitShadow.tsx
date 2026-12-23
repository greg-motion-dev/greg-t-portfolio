"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useFrame } from "@react-three/fiber";
import { Color, PlaneGeometry, type Mesh, type ShaderMaterial } from "three";
import { createPortraitShadowMaterial } from "@/shaders/portraitShadow";
import { orbitScene, portraitEdgeRadius, portraitRadius } from "./orbitConfig";

const shadowRenderOrder = 10;
const glowTintSeconds = 1.5;
const restingPulseTime = orbitScene.glowPulsePeriod / 2;

export interface PortraitShadowProps {
  readonly glowColor: string;
  readonly animate: boolean;
}

export default function PortraitShadow({ glowColor, animate }: PortraitShadowProps) {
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
      gsap.to(glow, { r, g, b, duration: animate ? glowTintSeconds : 0, ease: "sine.inOut" });
    },
    { dependencies: [glowColor, animate] },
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
