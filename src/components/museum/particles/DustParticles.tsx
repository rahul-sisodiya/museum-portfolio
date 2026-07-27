"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Points as ThreePoints, PointsMaterial } from "three";

type DustParticlesProps = {
  audioEnabled: boolean;
};

const COLOR_ENABLED = new Color("#fff0ca");
const COLOR_DISABLED = new Color("#f6e5bd");

export function DustParticles({ audioEnabled }: DustParticlesProps) {
  const points = useRef<ThreePoints>(null);
  const targetColor = useRef(new Color(COLOR_DISABLED));
  const currentColor = useRef(new Color(COLOR_DISABLED));

  const particles = useMemo(() => {
    const values = new Float32Array(900);
    for (let i = 0; i < values.length; i += 3) {
      values[i] = (Math.random() - 0.5) * 22;
      values[i + 1] = Math.random() * 5.6 + 0.45;
      values[i + 2] = Math.random() * -24 + 8;
    }
    return values;
  }, []);

  const geometry = useMemo(() => {
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new BufferAttribute(particles, 3));
    return bufferGeometry;
  }, [particles]);

  useEffect(() => {
    targetColor.current.copy(audioEnabled ? COLOR_ENABLED : COLOR_DISABLED);
  }, [audioEnabled]);

  useFrame(({ clock, camera }, delta) => {
    if (!points.current) return;
    const elapsed = clock.elapsedTime;
    points.current.rotation.y = Math.sin(elapsed * 0.08) * 0.018 + camera.position.x * 0.002;
    points.current.position.y = Math.sin(elapsed * 0.16) * 0.035;
    points.current.position.x = Math.sin(elapsed * 0.11) * 0.028;

    const material = points.current.material as PointsMaterial;
    if (!currentColor.current.equals(targetColor.current)) {
      currentColor.current.lerp(targetColor.current, Math.min(delta * 4, 1));
      material.color.copy(currentColor.current);
      material.needsUpdate = true;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <points ref={points} geometry={geometry} frustumCulled>
      <pointsMaterial
        transparent
        color={audioEnabled ? "#fff0ca" : "#f6e5bd"}
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
        opacity={0.55}
      />
    </points>
  );
}
