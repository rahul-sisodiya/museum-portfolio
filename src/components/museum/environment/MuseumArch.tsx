import type { ThreeElements } from "@react-three/fiber";

import { museumMaterials } from "@/components/museum/materials/museumMaterials";

type MuseumArchProps = ThreeElements["group"];

export function MuseumArch(props: MuseumArchProps) {
  return (
    <group {...props}>
      <mesh castShadow receiveShadow material={museumMaterials.stone}>
        <torusGeometry args={[1.7, 0.22, 18, 72, Math.PI]} />
      </mesh>
      <mesh castShadow receiveShadow position={[-1.7, -1.72, 0]} material={museumMaterials.stone}>
        <boxGeometry args={[0.46, 3.45, 0.56]} />
      </mesh>
      <mesh castShadow receiveShadow position={[1.7, -1.72, 0]} material={museumMaterials.stone}>
        <boxGeometry args={[0.46, 3.45, 0.56]} />
      </mesh>
      <mesh castShadow position={[0, -3.47, 0]} material={museumMaterials.gold}>
        <boxGeometry args={[4.2, 0.18, 0.62]} />
      </mesh>
    </group>
  );
}
