import { museumMaterials } from "@/components/museum/materials/museumMaterials";

export function MuseumFloor() {
  return (
    <group>
      <mesh
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -5]}
        material={museumMaterials.marble}
      >
        <planeGeometry args={[24, 42, 1, 1]} />
      </mesh>
    </group>
  );
}
