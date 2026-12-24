"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, Vector3, type Points, type ShaderMaterial } from "three";
import { createSeededRandom, randomBetween } from "@/lib/seededRandom";
import { createStarfieldMaterial } from "@/shaders/starfield";
import StarGlint from "./StarGlint";
import { starfield } from "./orbitConfig";

export interface StarfieldProps {
  readonly count: number;
  readonly animate: boolean;
  readonly glintTint: string;
}

interface StarfieldGeometry {
  readonly geometry: BufferGeometry;
  readonly glintCandidates: readonly Vector3[];
}

function createStarGeometry(count: number): StarfieldGeometry {
  const random = createSeededRandom(starfield.seed);
  const positions = new Float32Array(count * 3);
  const brightness = new Float32Array(count);
  const sizes = new Float32Array(count);
  const twinkles = new Float32Array(count);
  const phases = new Float32Array(count);
  const periods = new Float32Array(count);
  const glintCandidates: Vector3[] = [];

  for (let index = 0; index < count; index++) {
    const cosPolar = randomBetween(random, -1, 1);
    const sinPolar = Math.sqrt(1 - cosPolar ** 2);
    const azimuth = randomBetween(random, 0, Math.PI * 2);
    const radius = randomBetween(random, starfield.radius.min, starfield.radius.max);

    positions[index * 3] = radius * sinPolar * Math.cos(azimuth);
    positions[index * 3 + 1] = radius * sinPolar * Math.sin(azimuth);
    positions[index * 3 + 2] = radius * cosPolar;
    brightness[index] = randomBetween(random, starfield.brightness.min, starfield.brightness.max);
    sizes[index] = randomBetween(random, starfield.size.min, starfield.size.max);
    twinkles[index] = random() < starfield.twinkleShare ? 1 : 0;
    phases[index] = random();
    periods[index] = randomBetween(
      random,
      starfield.twinklePeriod.min,
      starfield.twinklePeriod.max,
    );
    if (twinkles[index] === 1) {
      glintCandidates.push(
        new Vector3(positions[index * 3], positions[index * 3 + 1], positions[index * 3 + 2]),
      );
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aBrightness", new BufferAttribute(brightness, 1));
  geometry.setAttribute("aSize", new BufferAttribute(sizes, 1));
  geometry.setAttribute("aTwinkle", new BufferAttribute(twinkles, 1));
  geometry.setAttribute("aPhase", new BufferAttribute(phases, 1));
  geometry.setAttribute("aPeriod", new BufferAttribute(periods, 1));
  return { geometry, glintCandidates };
}

export default function Starfield({ count, animate, glintTint }: StarfieldProps) {
  const pointsRef = useRef<Points<BufferGeometry, ShaderMaterial>>(null);

  const { geometry, glintCandidates } = useMemo(() => createStarGeometry(count), [count]);
  const material = useMemo(
    () =>
      createStarfieldMaterial({
        twinklePeak: starfield.twinklePeak,
        edgeFadeStart: starfield.edgeFadeStart,
      }),
    [],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((state) => {
    const uniforms = pointsRef.current?.material.uniforms;
    if (uniforms === undefined) {
      return;
    }
    const timeUniform = uniforms.uTime;
    const pixelRatioUniform = uniforms.uPixelRatio;
    if (timeUniform !== undefined) {
      timeUniform.value = animate ? state.clock.elapsedTime : 0;
    }
    if (pixelRatioUniform !== undefined) {
      pixelRatioUniform.value = state.viewport.dpr;
    }
  });

  return (
    <>
      <points ref={pointsRef} geometry={geometry} material={material} />
      <StarGlint candidates={glintCandidates} animate={animate} tintColor={glintTint} />
    </>
  );
}
