interface DeskProps {
  position: [number, number, number];
}

function Desk({ position }: DeskProps) {
  return (
    <group position={position}>

      {/* Tabletop */}
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[2, 0.1, 1]} />
        <meshStandardMaterial color="#C4A484" />
      </mesh>

      {/* Four legs */}
      {[
        [-0.9, 0.35, -0.4],
        [0.9, 0.35, -0.4],
        [-0.9, 0.35, 0.4],
        [0.9, 0.35, 0.4]
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[0.08, 0.7, 0.08]} />
          <meshStandardMaterial color="gray" />
        </mesh>
      ))}

    </group>
  );
}

export default Desk;