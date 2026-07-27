import { museumMaterials } from "@/components/museum/materials/museumMaterials";

type MuseumColumnProps = {
  position: [number, number, number];
};

export function MuseumColumn({ position }: MuseumColumnProps) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow material={museumMaterials.marble} position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.58, 0.72, 0.28, 48]} />
      </mesh>
      <mesh castShadow receiveShadow material={museumMaterials.marble} position={[0, 2.78, 0]}>
        <cylinderGeometry args={[0.42, 0.5, 5.3, 64]} />
      </mesh>
      <mesh castShadow receiveShadow material={museumMaterials.marble} position={[0, 5.54, 0]}>
        <cylinderGeometry args={[0.74, 0.58, 0.34, 48]} />
      </mesh>
      <mesh castShadow material={museumMaterials.gold} position={[0, 5.78, 0]}>
        <boxGeometry args={[1.35, 0.18, 1.35]} />
      </mesh>
    </group>
  );
}
