import { useMemo } from "react";
import { CubicBezierCurve3, Vector3 } from "three";

import { museumMaterials } from "@/components/museum/materials/museumMaterials";

function Rope({ x }: { x: number }) {
  const curve = useMemo(
    () =>
      new CubicBezierCurve3(
        new Vector3(x, 0.9, -3.25),
        new Vector3(x * 0.92, 0.62, -3.9),
        new Vector3(x * 0.92, 0.62, -5.7),
        new Vector3(x, 0.9, -6.35),
      ),
    [x],
  );

  return (
    <mesh material={museumMaterials.bronze}>
      <tubeGeometry args={[curve, 32, 0.035, 10, false]} />
    </mesh>
  );
}

export function MuseumRopes() {
  return (
    <group>
      {[-1.9, 1.9].map((x) => (
      <group key={x}>
        <Rope x={x} />
        {[-3.25, -6.35].map((z) => (
          <mesh key={`${x}-${z}`} castShadow material={museumMaterials.gold} position={[x, 0.45, z]}>
            <cylinderGeometry args={[0.08, 0.1, 0.9, 24]} />
          </mesh>
        ))}
      </group>
    ))}
    </group>
  );
}
