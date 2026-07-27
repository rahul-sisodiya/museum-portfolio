import { useEffect, useMemo, useState } from "react";
import { CanvasTexture, Texture } from "three";

import { museumMaterials } from "@/components/museum/materials/museumMaterials";

const galleries = ["Gallery I", "Gallery II", "Gallery III", "Gallery IV", "Gallery V", "Gallery VI"];

export function MuseumDirectory() {
  const [texture, setTexture] = useState<Texture | null>(null);

  const directoryTexture = useMemo(() => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 768;
      const context = canvas.getContext("2d");
      if (!context) return null;

      context.fillStyle = "#a69882";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#2d2118";
      context.textAlign = "center";
      context.font = "bold 44px Georgia";
      context.fillText("DIRECTORY", 256, 112);
      context.font = "34px Georgia";
      galleries.forEach((gallery, index) => {
        context.fillText(gallery, 256, 220 + index * 76);
      });

      const tex = new CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    } catch (error) {
      console.warn("[MuseumDirectory] Failed to create directory texture:", error);
      return null;
    }
  }, []);

  useEffect(() => {
    if (directoryTexture) {
      setTexture(directoryTexture);
    }
    return () => {
      if (directoryTexture) {
        directoryTexture.dispose();
      }
    };
  }, [directoryTexture]);

  return (
    <group position={[8.88, 2.75, -6.9]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh castShadow receiveShadow material={museumMaterials.wood}>
        <boxGeometry args={[3.1, 3.8, 0.18]} />
      </mesh>
      <mesh castShadow material={museumMaterials.gold} position={[0, 0, -0.11]}>
        <boxGeometry args={[2.82, 3.5, 0.04]} />
      </mesh>
      <mesh material={museumMaterials.agedStone} position={[0, 0, -0.14]}>
        <boxGeometry args={[2.56, 3.24, 0.04]} />
      </mesh>
      {texture ? (
        <mesh position={[0, 0, -0.18]}>
          <planeGeometry args={[2.38, 3.06]} />
          <meshBasicMaterial map={texture} />
        </mesh>
      ) : null}
    </group>
  );
}
