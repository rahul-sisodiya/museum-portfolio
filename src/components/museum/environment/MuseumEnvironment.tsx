"use client";

import { useEffect } from "react";

import { MuseumArch } from "@/components/museum/environment/MuseumArch";
import { MuseumBench } from "@/components/museum/environment/MuseumBench";
import { MuseumColumn } from "@/components/museum/environment/MuseumColumn";
import { MuseumDirectory } from "@/components/museum/environment/MuseumDirectory";
import { MuseumDoor } from "@/components/museum/environment/MuseumDoor";
import { MuseumFloor } from "@/components/museum/environment/MuseumFloor";
import { MuseumPedestal } from "@/components/museum/environment/MuseumPedestal";
import { MuseumRopes } from "@/components/museum/environment/MuseumRopes";
import { MuseumWall } from "@/components/museum/environment/MuseumWall";
import { applyFloorTexture } from "@/components/museum/materials/museumMaterials";

type MuseumEnvironmentProps = {
  hasEntered: boolean;
};

export function MuseumEnvironment({ hasEntered }: MuseumEnvironmentProps) {
  useEffect(() => {
    applyFloorTexture();
  }, []);

  return (
    <group>
      <MuseumFloor />
      <MuseumWall />
      <MuseumDoor isOpen={hasEntered} />
      <MuseumPedestal />
      <MuseumDirectory />
      <MuseumRopes />

      {[-8, -4, 4, 8].map((x) => (
        <group key={`columns-front-${x}`}>
          <MuseumColumn position={[x, 0, 2.5]} />
          <MuseumColumn position={[x, 0, -9.5]} />
        </group>
      ))}

      {[-5.5, 5.5].map((x) => (
        <group key={`bench-${x}`}>
          <MuseumBench position={[x, 0.12, -2.6]} rotation={[0, x < 0 ? 0.18 : -0.18, 0]} />
          <MuseumArch position={[x, 2.8, -12.25]} scale={[0.95, 1.15, 0.5]} />
        </group>
      ))}

      <MuseumArch position={[0, 3.1, -13.2]} scale={[1.7, 1.45, 0.7]} />
    </group>
  );
}
