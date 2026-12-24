"use client";

import HeroOrbit from "@/components/hero/HeroOrbit";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";

export interface InspectableOrbitProps {
  readonly tintSeconds: number;
}

export default function InspectableOrbit({ tintSeconds }: InspectableOrbitProps) {
  const { tint, tuning } = useOrbitState();
  return <HeroOrbit speed={tuning.speed} shapeSize={tuning.shapeSize} stars={tuning.stars} accent={tint} tintSeconds={tintSeconds} />;
}
