import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig, interpolate, AbsoluteFill } from 'remotion';

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  const rotY = t * 1.4;
  const rotX = Math.sin(t * 1.2) * 0.5;
  const scale = interpolate(Math.sin(t * 2), [-1, 1], [0.85, 1.25]);
  const camZ = interpolate(frame, [0, 3600], [5.5, 3.2], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#070913' }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, camZ], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={2.5} color="#38bdf8" />
        <pointLight position={[-5, -4, 4]} intensity={2} color="#f43f5e" />

        <mesh rotation={[rotX, rotY, 0]} scale={[scale, scale, scale]}>
          <torusKnotGeometry args={[1, 0.32, 160, 24]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.15} />
        </mesh>

        <mesh rotation={[-rotX * 0.6, -rotY * 0.8, 0.4]}>
          <icosahedronGeometry args={[2.1, 1]} />
          <meshStandardMaterial color="#38bdf8" wireframe />
        </mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
