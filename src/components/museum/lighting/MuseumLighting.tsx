export function MuseumLighting() {
  return (
    <group>
      <ambientLight intensity={0.72} color="#f0dfc0" />
      <directionalLight
        castShadow
        color="#ffd494"
        intensity={2.8}
        position={[-7, 9, 6]}
        shadow-camera-bottom={-12}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />
      {[-6.5, -2.2, 2.2, 6.5].map((x, i) => (
        <spotLight
          key={x}
          angle={0.26}
          castShadow={i === 1 || i === 2}
          color="#ffdca8"
          distance={14}
          intensity={4.8}
          penumbra={0.72}
          position={[x, 5.9, -2.8]}
          shadow-mapSize={[512, 512]}
          shadow-bias={-0.0005}
        />
      ))}
      <pointLight color="#fff1d2" intensity={20} position={[0, 4.2, 5.6]} distance={9} decay={2} />
    </group>
  );
}
