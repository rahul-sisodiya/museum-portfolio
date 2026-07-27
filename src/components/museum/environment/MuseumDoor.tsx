"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";

import { museumMaterials } from "@/components/museum/materials/museumMaterials";

type DoorLeafProps = {
  side: -1 | 1;
  position: [number, number, number];
};

function DoorLeaf({ side, position }: DoorLeafProps) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow material={museumMaterials.wood} position={[side * 0.95, 2.05, 0]}>
        <boxGeometry args={[1.9, 4.1, 0.22]} />
      </mesh>
      {[1.1, 2.05, 3].map((y) => (
        <mesh key={y} castShadow material={museumMaterials.bronze} position={[side * 0.95, y, -0.14]}>
          <boxGeometry args={[1.55, 0.08, 0.06]} />
        </mesh>
      ))}
      <mesh castShadow material={museumMaterials.gold} position={[side * 0.32, 2.12, -0.18]}>
        <sphereGeometry args={[0.12, 24, 16]} />
      </mesh>
    </group>
  );
}

type MuseumDoorProps = {
  isOpen: boolean;
};

export function MuseumDoor({ isOpen }: MuseumDoorProps) {
  const leftDoor = useRef<Group>(null);
  const rightDoor = useRef<Group>(null);
  const openValue = useRef(0);

  useFrame((_, delta) => {
    const target = isOpen ? 1 : 0;
    openValue.current += (target - openValue.current) * Math.min(delta * 1.2, 1);
    const eased = openValue.current * openValue.current * (3 - 2 * openValue.current);
    const angle = eased * 1.18;
    if (leftDoor.current) leftDoor.current.rotation.y = angle;
    if (rightDoor.current) rightDoor.current.rotation.y = -angle;
  });

  return (
    <group position={[0, 0, 7.65]}>
      <mesh castShadow receiveShadow position={[0, 3.2, 0.18]} material={museumMaterials.stone}>
        <boxGeometry args={[6.2, 6.45, 0.6]} />
      </mesh>
      <mesh position={[0, 3.15, -0.12]} material={museumMaterials.agedStone}>
        <boxGeometry args={[4.8, 4.9, 0.66]} />
      </mesh>
      <group ref={leftDoor} position={[-2.05, 0, -0.32]}>
        <DoorLeaf side={1} position={[0, 0, 0]} />
      </group>
      <group ref={rightDoor} position={[2.05, 0, -0.32]}>
        <DoorLeaf side={-1} position={[0, 0, 0]} />
      </group>
      <mesh castShadow material={museumMaterials.gold} position={[0, 5.65, -0.2]}>
        <boxGeometry args={[5.4, 0.16, 0.12]} />
      </mesh>
    </group>
  );
}
