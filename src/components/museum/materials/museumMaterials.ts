import { MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, Texture, TextureLoader } from "three";

let floorTexture: Texture | null = null;

export const museumMaterials = {
  marble: new MeshPhysicalMaterial({
    color: "#d8d0c4",
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 0.68,
    clearcoatRoughness: 0.16,
    reflectivity: 0.58,
  }),
  stone: new MeshStandardMaterial({
    color: "#b9ad99",
    roughness: 0.72,
    metalness: 0.01,
  }),
  agedStone: new MeshStandardMaterial({
    color: "#998d79",
    roughness: 0.82,
  }),
  wood: new MeshStandardMaterial({
    color: "#5a2f19",
    roughness: 0.44,
    metalness: 0.02,
  }),
  glass: new MeshPhysicalMaterial({
    color: "#d9eff4",
    roughness: 0.04,
    transmission: 0.38,
    thickness: 0.42,
    transparent: true,
    opacity: 0.45,
  }),
  gold: new MeshStandardMaterial({
    color: "#c7a75d",
    roughness: 0.28,
    metalness: 0.88,
  }),
  bronze: new MeshStandardMaterial({
    color: "#8b6038",
    roughness: 0.36,
    metalness: 0.72,
  }),
};

const FLOOR_TEXTURE_DATA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' fill='%23d6cfc4'/%3E%3Cpath d='M0 48h96M48 0v96' stroke='%23a89986' stroke-width='1' opacity='.42'/%3E%3Cpath d='M16 18c18 10 33-8 54 6M10 76c20-16 46 10 74-8' fill='none' stroke='%23f6efe4' stroke-width='2' opacity='.35'/%3E%3C/svg%3E";

export function applyFloorTexture() {
  if (floorTexture) return;

  try {
    const loader = new TextureLoader();
    floorTexture = loader.load(
      FLOOR_TEXTURE_DATA,
      () => {
        if (floorTexture) {
          museumMaterials.marble.map = floorTexture;
          museumMaterials.marble.needsUpdate = true;
        }
      },
      undefined,
      (error) => {
        console.warn("[museumMaterials] Failed to load floor texture:", error);
        floorTexture = null;
      },
    );
    if (floorTexture) {
      floorTexture.wrapS = RepeatWrapping;
      floorTexture.wrapT = RepeatWrapping;
      floorTexture.repeat.set(8, 14);
    }
  } catch (error) {
    console.warn("[museumMaterials] applyFloorTexture failed:", error);
  }
}

export function disposeMuseumMaterials() {
  if (floorTexture) {
    floorTexture.dispose();
    floorTexture = null;
  }
  Object.values(museumMaterials).forEach((material) => {
    if (material.map) material.map.dispose();
    material.dispose();
  });
}
