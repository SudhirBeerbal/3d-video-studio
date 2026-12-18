import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from '@remotion/three';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

function createHoodieTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#222428';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 52px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sudhir B.', 256, 210);
    ctx.fillText('Films', 256, 272);
    ctx.fillStyle = '#181a1d';
    ctx.fillRect(146, 330, 220, 120);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const PresenterCharacter: React.FC<{
  frame: number;
  fps: number;
  talkingIntensity: number;
}> = ({ frame, fps, talkingIntensity }) => {
  const hoodieTex = useMemo(() => createHoodieTexture(), []);
  const t = frame / fps;

  const breath = Math.sin(t * 2.4) * 0.025;
  const headNod =
    Math.sin(t * 5.2) * 0.05 * talkingIntensity + Math.sin(t * 1.5) * 0.03;
  const headTurn = Math.sin(t * 2.1) * 0.08;
  const gestureY = Math.sin(t * 4.5) * 0.08 * talkingIntensity;
  const gestureRot = Math.sin(t * 3.8) * 0.18 * talkingIntensity;

  return (
    <group position={[0, -0.35 + breath, 1.35]}>
      {/* Crossed Legs */}
      <mesh position={[-0.16, -0.78, 0.02]} rotation={[0, 0, -0.04]}>
        <cylinderGeometry args={[0.09, 0.075, 0.72, 16]} />
        <meshStandardMaterial color="#c69072" roughness={0.6} />
      </mesh>
      <mesh position={[0.12, -0.78, 0.14]} rotation={[0.06, 0, 0.14]}>
        <cylinderGeometry args={[0.09, 0.075, 0.72, 16]} />
        <meshStandardMaterial color="#c69072" roughness={0.6} />
      </mesh>

      {/* Black Sneakers */}
      <mesh position={[-0.18, -1.16, 0.1]}>
        <boxGeometry args={[0.18, 0.11, 0.34]} />
        <meshStandardMaterial color="#111317" roughness={0.4} />
      </mesh>
      <mesh position={[0.06, -1.16, 0.24]} rotation={[0, -0.25, 0]}>
        <boxGeometry args={[0.18, 0.11, 0.34]} />
        <meshStandardMaterial color="#111317" roughness={0.4} />
      </mesh>

      {/* Black Shorts */}
      <mesh position={[-0.15, -0.26, 0.02]}>
        <cylinderGeometry args={[0.16, 0.15, 0.44, 18]} />
        <meshStandardMaterial color="#1d1f23" roughness={0.85} />
      </mesh>
      <mesh position={[0.15, -0.26, 0.05]} rotation={[0.05, 0, 0.08]}>
        <cylinderGeometry args={[0.16, 0.15, 0.44, 18]} />
        <meshStandardMaterial color="#1d1f23" roughness={0.85} />
      </mesh>

      {/* Charcoal Hoodie Torso ("Sudhir B. Films") */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.31, 0.34, 0.76, 24]} />
        <meshStandardMaterial map={hoodieTex} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.7, -0.04]} rotation={[0.3, 0, 0]}>
        <torusGeometry args={[0.23, 0.085, 14, 24]} />
        <meshStandardMaterial color="#232529" roughness={0.9} />
      </mesh>

      {/* Left Arm holding White Mug */}
      <group position={[0.36, 0.48, 0.08]} rotation={[0.45, 0, -0.22]}>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.095, 0.085, 0.46, 16]} />
          <meshStandardMaterial color="#222428" roughness={0.9} />
        </mesh>
        <group position={[-0.14, -0.38, 0.22]} rotation={[1.1, 0, 0.6]}>
          <mesh>
            <cylinderGeometry args={[0.08, 0.075, 0.36, 16]} />
            <meshStandardMaterial color="#222428" roughness={0.9} />
          </mesh>
          <mesh position={[-0.12, -0.18, 0.05]} rotation={[-1.1, 0, 0]}>
            <cylinderGeometry args={[0.085, 0.08, 0.19, 20]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Right Arm (talking gesture) */}
      <group
        position={[-0.38, 0.48 + gestureY, 0.06]}
        rotation={[-0.25 + gestureRot, 0, 0.28]}
      >
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.095, 0.085, 0.48, 16]} />
          <meshStandardMaterial color="#222428" roughness={0.9} />
        </mesh>
        <mesh position={[0.02, -0.5, 0.05]}>
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshStandardMaterial color="#c69072" roughness={0.6} />
        </mesh>
      </group>

      {/* Head, Glasses & Hair */}
      <group position={[0, 1.06, 0.03]} rotation={[headNod, headTurn, 0]}>
        <mesh scale={[0.92, 1.08, 0.95]}>
          <sphereGeometry args={[0.31, 28, 28]} />
          <meshStandardMaterial color="#d29b7c" roughness={0.55} />
        </mesh>
        <mesh position={[-0.29, -0.02, -0.02]}>
          <sphereGeometry args={[0.065, 14, 14]} />
          <meshStandardMaterial color="#c88e6e" roughness={0.6} />
        </mesh>
        <mesh position={[0.29, -0.02, -0.02]}>
          <sphereGeometry args={[0.065, 14, 14]} />
          <meshStandardMaterial color="#c88e6e" roughness={0.6} />
        </mesh>
        <mesh position={[-0.11, 0.09, 0.27]} rotation={[0, 0, 0.08]}>
          <boxGeometry args={[0.11, 0.026, 0.03]} />
          <meshStandardMaterial color="#241914" />
        </mesh>
        <mesh position={[0.11, 0.09, 0.27]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[0.11, 0.026, 0.03]} />
          <meshStandardMaterial color="#241914" />
        </mesh>
        <mesh position={[-0.11, 0.02, 0.27]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.11, 0.02, 0.305]}>
          <sphereGeometry args={[0.024, 14, 14]} />
          <meshStandardMaterial color="#2b1b12" />
        </mesh>
        <mesh position={[0.11, 0.02, 0.27]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.11, 0.02, 0.305]}>
          <sphereGeometry args={[0.024, 14, 14]} />
          <meshStandardMaterial color="#2b1b12" />
        </mesh>
        <mesh position={[-0.115, 0.02, 0.315]}>
          <torusGeometry args={[0.075, 0.013, 10, 24]} />
          <meshStandardMaterial color="#111317" roughness={0.25} />
        </mesh>
        <mesh position={[0.115, 0.02, 0.315]}>
          <torusGeometry args={[0.075, 0.013, 10, 24]} />
          <meshStandardMaterial color="#111317" roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.035, 0.32]}>
          <boxGeometry args={[0.08, 0.016, 0.016]} />
          <meshStandardMaterial color="#111317" />
        </mesh>
        <mesh position={[0, 0.21, -0.03]} scale={[1.05, 0.72, 1.08]}>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial color="#2d1e17" roughness={0.8} />
        </mesh>
        <mesh
          position={[0.06, 0.31, 0.11]}
          rotation={[0.25, -0.2, -0.25]}
          scale={[1.1, 0.55, 0.9]}
        >
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshStandardMaterial color="#38251c" roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
};

const OfficeEnvironment: React.FC = () => {
  return (
    <group>
      {/* Floor & Rug */}
      <mesh position={[0, -1.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#4a2c18" roughness={0.6} />
      </mesh>
      <mesh position={[0, -1.54, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.5, 4.5]} />
        <meshStandardMaterial color="#b89f82" roughness={0.9} />
      </mesh>

      {/* Mahogany Conference Table */}
      <mesh position={[0, -0.58, 0.2]}>
        <boxGeometry args={[4.4, 0.14, 1.7]} />
        <meshStandardMaterial color="#5c2d16" roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[-1.4, -1.06, 0.2]}>
        <boxGeometry args={[0.55, 0.92, 0.8]} />
        <meshStandardMaterial color="#4d2411" roughness={0.4} />
      </mesh>
      <mesh position={[1.4, -1.06, 0.2]}>
        <boxGeometry args={[0.55, 0.92, 0.8]} />
        <meshStandardMaterial color="#4d2411" roughness={0.4} />
      </mesh>

      {/* Leather Chairs */}
      <group position={[-1.55, -0.55, -0.45]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.72, 0.95, 0.18]} />
          <meshStandardMaterial color="#8b5232" roughness={0.45} />
        </mesh>
      </group>
      <group position={[1.55, -0.55, -0.45]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.72, 0.95, 0.18]} />
          <meshStandardMaterial color="#8b5232" roughness={0.45} />
        </mesh>
      </group>

      {/* Wood-Paneled Walls & Wall Sconces */}
      <mesh position={[-2.7, 0.8, -1.2]}>
        <boxGeometry args={[1.4, 5.2, 0.3]} />
        <meshStandardMaterial color="#592c16" roughness={0.45} />
      </mesh>
      <mesh position={[2.7, 0.8, -1.2]}>
        <boxGeometry args={[1.4, 5.2, 0.3]} />
        <meshStandardMaterial color="#592c16" roughness={0.45} />
      </mesh>
      <mesh position={[-2.35, 1.35, -0.95]}>
        <cylinderGeometry args={[0.11, 0.15, 0.26, 16]} />
        <meshStandardMaterial
          color="#fff7ed"
          emissive="#fbbf24"
          emissiveIntensity={1.6}
        />
      </mesh>
      <mesh position={[2.35, 1.35, -0.95]}>
        <cylinderGeometry args={[0.11, 0.15, 0.26, 16]} />
        <meshStandardMaterial
          color="#fff7ed"
          emissive="#fbbf24"
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* Window Frame */}
      <mesh position={[0, 0.8, -1.8]}>
        <boxGeometry args={[0.12, 5.2, 0.14]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* NYC Skyline & Empire State Building */}
      <group position={[0, -0.4, -5.5]}>
        <mesh position={[0, 2.5, -2]}>
          <planeGeometry args={[18, 14]} />
          <meshStandardMaterial color="#bae6fd" />
        </mesh>
        <group position={[1.15, 0.6, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.85, 3.2, 0.75]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
          <mesh position={[0, 1.9, 0]}>
            <boxGeometry args={[0.52, 0.75, 0.52]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          <mesh position={[0, 2.85, 0]}>
            <cylinderGeometry args={[0.02, 0.08, 1.25, 12]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
        </group>
        <mesh position={[-1.6, 0.1, -0.5]}>
          <boxGeometry args={[1.1, 2.4, 0.9]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[-0.4, -0.2, -0.7]}>
          <boxGeometry args={[0.9, 1.9, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
        <mesh position={[2.4, 0.2, -0.4]}>
          <boxGeometry args={[1.0, 2.6, 0.9]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
      </group>
    </group>
  );
};

const MountStHelensDiorama: React.FC<{ frame: number }> = ({ frame }) => {
  const quakeShake =
    frame >= 720 && frame <= 1150
      ? Math.sin(frame * 1.9) *
        interpolate(frame, [720, 920, 1150], [0, 0.18, 0])
      : 0;

  const collapseProgress = interpolate(frame, [1080, 1420], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blastProgress = interpolate(frame, [1320, 2100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flattenProgress = interpolate(frame, [1650, 2250], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const summitHeight = interpolate(collapseProgress, [0, 1], [2.4, 1.45]);
  const summitRadiusTop = interpolate(collapseProgress, [0, 1], [0.55, 1.35]);

  const trees = useMemo(() => {
    const items: Array<{ x: number; z: number; h: number }> = [];
    for (let i = 0; i < 42; i++) {
      const angle = (i / 42) * Math.PI * 2;
      const dist = 2.3 + ((i * 37) % 10) * 0.24;
      items.push({
        x: Math.cos(angle) * dist,
        z: Math.sin(angle) * dist,
        h: 0.35 + ((i * 19) % 5) * 0.07,
      });
    }
    return items;
  }, []);

  const ashParticles = useMemo(() => {
    const pts: Array<{ x: number; y: number; z: number; s: number }> = [];
    for (let i = 0; i < 65; i++) {
      pts.push({
        x: ((i * 73) % 100) / 100,
        y: ((i * 41) % 100) / 100,
        z: (((i * 29) % 100) - 50) / 50,
        s: 0.12 + ((i * 17) % 10) * 0.035,
      });
    }
    return pts;
  }, []);

  const plumeRings = [0, 1, 2, 3, 4, 5];

  return (
    <group position={[quakeShake, quakeShake * 0.5 - 0.6, 0]}>
      {/* Terrain Base */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[5.5, 5.5, 0.2, 48]} />
        <meshStandardMaterial
          color={flattenProgress > 0.5 ? '#57534e' : '#2d4c2b'}
          roughness={0.9}
        />
      </mesh>

      {/* Main Volcano Body */}
      <mesh position={[0, summitHeight / 2, 0]}>
        <cylinderGeometry args={[summitRadiusTop, 2.4, summitHeight, 36]} />
        <meshStandardMaterial color="#4b5563" roughness={0.9} />
      </mesh>

      {/* Snow-Capped Summit Cone (slides off during northern flank collapse) */}
      {collapseProgress < 0.98 && (
        <group
          position={[
            collapseProgress * 2.6,
            summitHeight - 0.15 - collapseProgress * 1.45,
            -collapseProgress * 0.8,
          ]}
          rotation={[0, 0, -collapseProgress * 1.15]}
          scale={1 - collapseProgress * 0.35}
        >
          <mesh position={[0, 0.42, 0]}>
            <coneGeometry args={[0.92, 0.95, 32]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* Glowing Horseshoe Crater Core */}
      {collapseProgress > 0.1 && (
        <mesh
          position={[0.15, summitHeight - 0.05, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[summitRadiusTop * 0.82, 28]} />
          <meshStandardMaterial
            color="#ea580c"
            emissive="#f97316"
            emissiveIntensity={interpolate(
              frame,
              [1080, 1800, 3600],
              [0.5, 3.2, 0.4]
            )}
          />
        </mesh>
      )}

      {/* Lateral Blast & Ash Plume */}
      {blastProgress > 0 && blastProgress < 1 && (
        <group position={[0.4, 1.3, 0]}>
          {ashParticles.map((p, idx) => {
            const travel = blastProgress * (1.5 + p.x * 4.2);
            const spreadY = p.y * blastProgress * 2.4;
            const spreadZ = p.z * blastProgress * 2.6;
            const scale =
              p.s * (1 + blastProgress * 3.5) * (1 - blastProgress * 0.5);
            return (
              <mesh
                key={idx}
                position={[travel, spreadY - blastProgress * 0.3, spreadZ]}
                scale={[scale, scale, scale]}
              >
                <dodecahedronGeometry args={[0.35, 1]} />
                <meshStandardMaterial
                  color={idx % 3 === 0 ? '#fb923c' : '#78716c'}
                  emissive={idx % 4 === 0 ? '#ea580c' : '#000000'}
                  emissiveIntensity={1.2 * (1 - blastProgress)}
                  roughness={0.95}
                />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Vertical Ash Column */}
      {frame >= 2400 && (
        <group position={[0, 1.4, 0]}>
          {plumeRings.map((i) => {
            const rise = ((frame - 2400) / 1200) * 1.8 + i * 0.48;
            const radius = 0.55 + i * 0.26;
            return (
              <mesh
                key={i}
                position={[Math.sin(i + frame * 0.01) * 0.15, rise, 0]}
              >
                <sphereGeometry args={[radius, 18, 18]} />
                <meshStandardMaterial color="#9ca3af" roughness={0.95} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Surrounding Pine Forest (flattens outward during lateral blast) */}
      {trees.map((tree, idx) => {
        const hitDelay = Math.max(0, flattenProgress * 1.4 - (idx % 7) * 0.05);
        const tilt = Math.min(Math.PI / 2.1, hitDelay * (Math.PI / 2.1));
        return (
          <group
            key={idx}
            position={[tree.x, 0.05, tree.z]}
            rotation={[0, Math.atan2(-tree.z, tree.x), -tilt]}
          >
            <mesh position={[0, tree.h / 2, 0]}>
              <coneGeometry args={[0.14, tree.h, 8]} />
              <meshStandardMaterial
                color={flattenProgress > 0.6 ? '#57534e' : '#166534'}
                roughness={0.85}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

const CameraRig: React.FC<{
  position: [number, number, number];
  target: [number, number, number];
}> = ({ position, target }) => {
  const dummy = useMemo(() => new THREE.Object3D(), []);
  return (
    <primitive
      object={dummy}
      ref={(node: THREE.Object3D | null) => {
        if (node && node.parent) {
          const cam = (node.parent as unknown as { camera?: THREE.Camera })
            .camera;
          if (cam) {
            cam.position.set(position[0], position[1], position[2]);
            cam.lookAt(target[0], target[1], target[2]);
          }
        }
      }}
    />
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const showPresenter = frame < 420 || (frame >= 2520 && frame < 3060);

  let camPos: [number, number, number] = [0, 0.4, 3.8];
  let camLookAt: [number, number, number] = [0, 0.25, 1.35];

  if (frame < 420) {
    const zoom = interpolate(frame, [0, 420], [3.9, 3.35]);
    camPos = [interpolate(frame, [0, 420], [-0.15, 0.15]), 0.35, zoom];
    camLookAt = [0, 0.25, 1.35];
  } else if (frame < 1080) {
    const angle = interpolate(frame, [420, 1080], [-0.45, 0.35]);
    camPos = [Math.sin(angle) * 5.2, 2.3, Math.cos(angle) * 5.2];
    camLookAt = [0, 0.7, 0];
  } else if (frame < 1980) {
    const panX = interpolate(frame, [1080, 1980], [-0.6, 1.8]);
    camPos = [panX, 2.0, 5.4];
    camLookAt = [0.8, 0.6, 0];
  } else if (frame < 2520) {
    const orbit = interpolate(frame, [1980, 2520], [0.4, 1.4]);
    camPos = [Math.sin(orbit) * 5.0, 2.9, Math.cos(orbit) * 5.0];
    camLookAt = [0, 0.4, 0];
  } else if (frame < 3060) {
    const zoom = interpolate(frame, [2520, 3060], [3.6, 3.1]);
    camPos = [0.1, 0.38, zoom];
    camLookAt = [0, 0.35, 1.35];
  } else {
    const finalOrbit = interpolate(frame, [3060, 3600], [0, Math.PI * 0.85]);
    camPos = [Math.sin(finalOrbit) * 4.8, 2.6, Math.cos(finalOrbit) * 4.8];
    camLookAt = [0, 0.5, 0];
  }

  const popScale = spring({
    frame: frame % 420,
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: showPresenter ? '#1e1b18' : '#1c2430' }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: camPos, fov: 44 }}
      >
        <ambientLight intensity={showPresenter ? 0.75 : 0.65} />
        <directionalLight
          position={showPresenter ? [2.5, 4.5, 4] : [4, 7, 3]}
          intensity={showPresenter ? 2.1 : 2.6}
          color={showPresenter ? '#fff7ed' : '#fed7aa'}
        />
        <pointLight
          position={[-3, 2, 3]}
          intensity={1.2}
          color={showPresenter ? '#f59e0b' : '#38bdf8'}
        />

        {showPresenter ? (
          <>
            <OfficeEnvironment />
            <PresenterCharacter frame={frame} fps={fps} talkingIntensity={1} />
          </>
        ) : (
          <MountStHelensDiorama frame={frame} />
        )}

        <CameraRig position={camPos} target={camLookAt} />
      </ThreeCanvas>

      {frame >= 420 && frame < 1080 && (
        <div
          style={{
            position: 'absolute',
            top: 140,
            width: '100%',
            textAlign: 'center',
            fontFamily: 'sans-serif',
            color: '#ffffff',
            textShadow: '0 4px 18px rgba(0,0,0,0.85)',
            transform: `scale(${popScale})`,
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700, color: '#fbbf24' }}>
            MAY 18, 1980
          </div>
          <div style={{ fontSize: 56, fontWeight: 900 }}>
            MOUNT ST. HELENS
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: '#f87171' }}>
            MAGNITUDE 5.1 QUAKE
          </div>
        </div>
      )}

      {frame >= 2600 && frame < 3060 && (
        <div
          style={{
            position: 'absolute',
            bottom: 240,
            width: '100%',
            textAlign: 'center',
            fontFamily: 'sans-serif',
            color: '#ffffff',
            textShadow: '0 4px 18px rgba(0,0,0,0.9)',
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: '#fb923c' }}>
            -1,300 FEET
          </div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>
            ELEVATION LOST
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
