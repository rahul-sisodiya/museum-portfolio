import { museumMaterials } from "@/components/museum/materials/museumMaterials";

export function MuseumWall() {
  return (
    <group>
      <mesh receiveShadow castShadow position={[0, 3.1, -15.5]} material={museumMaterials.stone}>
        <boxGeometry args={[22, 6.2, 0.55]} />
      </mesh>
      <mesh receiveShadow castShadow position={[-11.2, 3.1, -4.5]} material={museumMaterials.stone}>
        <boxGeometry args={[0.55, 6.2, 24]} />
      </mesh>
      <mesh receiveShadow castShadow position={[11.2, 3.1, -4.5]} material={museumMaterials.stone}>
        <boxGeometry args={[0.55, 6.2, 24]} />
      </mesh>
      <mesh receiveShadow castShadow position={[0, 6.22, -4.5]} material={museumMaterials.agedStone}>
        <boxGeometry args={[22.4, 0.36, 24.4]} />
      </mesh>
      <mesh castShadow position={[0, 6.05, -4.5]} material={museumMaterials.gold}>
        <torusGeometry args={[4.2, 0.035, 8, 96]} />
      </mesh>
      {[-6.8, 0, 6.8].map((x) => (
        <mesh key={`panel-${x}`} castShadow position={[x, 3.15, -15.18]} material={museumMaterials.agedStone}>
          <boxGeometry args={[3.8, 3.15, 0.16]} />
        </mesh>
      ))}
      {[-10.88, 10.88].map((x) =>
        [-9.6, -4.6, 0.4].map((z) => (
          <mesh key={`empty-wall-${x}-${z}`} castShadow position={[x, 3.05, z]} material={museumMaterials.agedStone}>
            <boxGeometry args={[0.14, 2.7, 3.15]} />
          </mesh>
        )),
      )}
    </group>
  );
}
