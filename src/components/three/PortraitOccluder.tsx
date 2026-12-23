"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { portraitPolygons, type PortraitMorph } from "@/components/hero/portraitMorph";
import { portraitOccluderRadius } from "./orbitConfig";

const occluderRadius = portraitOccluderRadius();

export interface PortraitOccluderProps {
  readonly morph: RefObject<PortraitMorph>;
}

export default function PortraitOccluder({ morph }: PortraitOccluderProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    const { shape, progress } = morph.current;
    const { sides, reach } = portraitPolygons[shape];
    const innerReach = reach * Math.cos(Math.PI / sides);
    meshRef.current?.scale.setScalar(1 + (innerReach - 1) * progress);
  });

  return (
    <mesh ref={meshRef} renderOrder={-1}>
      <sphereGeometry args={[occluderRadius, 48, 24]} />
      <meshBasicMaterial colorWrite={false} />
    </mesh>
  );
}
