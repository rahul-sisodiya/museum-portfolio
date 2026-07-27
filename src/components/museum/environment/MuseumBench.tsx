import type { ThreeElements } from "@react-three/fiber";

import { museumMaterials } from "@/components/museum/materials/museumMaterials";

type MuseumBenchProps = ThreeElements["group"];

export function MuseumBench(props: MuseumBenchProps) {
  return (
    <group {...props}>
      <mesh castShadow receiveShadow material={museumMaterials.wood} position={[0, 0.42, 0]}>
        <boxGeometry args={[3.2, 0.22, 0.72]} />
      </mesh>
      {[-1.18, 1.18].map((x) => (
        <mesh key={x} castShadow material={museumMaterials.bronze} position={[x, 0.22, 0]}>
          <boxGeometry args={[0.16, 0.44, 0.58]} />
        </mesh>
      ))}
    </group>
  );
}
