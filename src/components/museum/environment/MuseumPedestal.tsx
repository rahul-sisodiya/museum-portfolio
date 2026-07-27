import { museumMaterials } from "@/components/museum/materials/museumMaterials";

export function MuseumPedestal() {
  return (
    <group position={[0, 0, -4.8]}>
      <mesh castShadow receiveShadow material={museumMaterials.marble} position={[0, 0.42, 0]}>
        <cylinderGeometry args={[1.18, 1.38, 0.84, 72]} />
      </mesh>
      <mesh castShadow receiveShadow material={museumMaterials.marble} position={[0, 0.98, 0]}>
        <cylinderGeometry args={[0.9, 1.05, 0.28, 72]} />
      </mesh>
      <mesh castShadow material={museumMaterials.gold} position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.08, 72]} />
      </mesh>
    </group>
  );
}
