import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { adventureConfig } from '../../config/adventure';
import { getCarnivalTextures } from './textures';

// ─── Sculpted Blossom Tree ───────────────────────────────────────────────────
function BlossomTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Tapered trunk */}
      <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.34, 2.8, 12]} />
        <meshStandardMaterial color="#6D4C42" roughness={0.92} />
      </mesh>
      {/* Branches */}
      <mesh position={[-0.45, 2.5, 0.2]} rotation={[0.2, 0, 0.5]} castShadow>
        <cylinderGeometry args={[0.07, 0.13, 1.3, 8]} />
        <meshStandardMaterial color="#6D4C42" roughness={0.92} />
      </mesh>
      <mesh position={[0.45, 2.6, -0.15]} rotation={[-0.2, 0, -0.48]} castShadow>
        <cylinderGeometry args={[0.07, 0.13, 1.3, 8]} />
        <meshStandardMaterial color="#6D4C42" roughness={0.92} />
      </mesh>
      {/* Layered organic blossom canopy */}
      {[
        { pos: [0, 3.6, 0], r: 1.45, col: '#E9AAB9' },
        { pos: [-0.95, 3.2, 0.45], r: 1.05, col: '#F7DDE3' },
        { pos: [0.95, 3.3, -0.35], r: 1.1, col: '#DFA0B0' },
        { pos: [0.15, 4.35, 0.2], r: 0.95, col: '#FFEDF1' },
        { pos: [-0.35, 3.4, -0.8], r: 0.9, col: '#E9AAB9' },
      ].map((c, i) => (
        <mesh key={i} position={c.pos as [number, number, number]} castShadow receiveShadow>
          <sphereGeometry args={[c.r, 14, 14]} />
          <meshStandardMaterial color={c.col} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

// ─── Ornate Victorian Lamp Post ──────────────────────────────────────────────
function LampPost({ position, side }: { position: [number, number, number]; side: 'left' | 'right' }) {
  const armDir = side === 'left' ? 1 : -1;
  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.26, 0.5, 12]} />
        <meshStandardMaterial color="#39232F" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Fluted Pole */}
      <mesh position={[0, 2.4, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 4.2, 12]} />
        <meshStandardMaterial color="#39232F" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Gold collar */}
      <mesh position={[0, 4.3, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.14, 12]} />
        <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Curved arm */}
      <mesh position={[armDir * 0.35, 4.45, 0]} rotation={[0, 0, armDir * -0.35]}>
        <cylinderGeometry args={[0.035, 0.045, 0.85, 8]} />
        <meshStandardMaterial color="#39232F" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Glass Lantern */}
      <mesh position={[armDir * 0.65, 4.28, 0]}>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshStandardMaterial color="#FFF7DB" emissive="#FFD57A" emissiveIntensity={2.5} />
      </mesh>
      <mesh position={[armDir * 0.65, 4.55, 0]}>
        <coneGeometry args={[0.24, 0.2, 8]} />
        <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

// ─── Overhead String Lights & Carnival Bunting ───────────────────────────────
function OverheadGarland({ z }: { z: number }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.8, 4.5, z),
        new THREE.Vector3(-2.4, 3.9, z),
        new THREE.Vector3(0, 3.65, z),
        new THREE.Vector3(2.4, 3.9, z),
        new THREE.Vector3(4.8, 4.5, z),
      ]),
    [z]
  );

  const wireGeo = useMemo(() => new THREE.TubeGeometry(curve, 24, 0.02, 6, false), [curve]);
  const bulbs = useMemo(() => curve.getPoints(9), [curve]);
  const flagColors = ['#F7DDE3', '#D8B58A', '#E9AAB9', '#FFFCF8', '#C77D91'];

  return (
    <group>
      <mesh geometry={wireGeo}>
        <meshStandardMaterial color="#39232F" roughness={0.8} />
      </mesh>
      {bulbs.slice(1, -1).map((pt, i) => (
        <group key={i} position={[pt.x, pt.y, pt.z]}>
          <mesh position={[0, -0.07, 0]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#FFF7D6" emissive="#FFD470" emissiveIntensity={2.4} />
          </mesh>
          <mesh position={[0, -0.24, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.14, 0.26, 3]} />
            <meshStandardMaterial color={flagColors[i % flagColors.length]} roughness={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─── Flower Bed Planter ──────────────────────────────────────────────────────
function FlowerBed({ position }: { position: [number, number, number] }) {
  const flowerCols = ['#F7DDE3', '#E9AAB9', '#C77D91', '#FFFCF8'];
  return (
    <group position={position}>
      {/* Stone border */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.36, 4.4]} />
        <meshStandardMaterial color="#EFE0DA" roughness={0.85} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[1.15, 0.08, 4.1]} />
        <meshStandardMaterial color="#4D372E" roughness={1} />
      </mesh>
      {/* Foliage + blossoms */}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((z, i) => (
        <group key={i} position={[0, 0.48, z]}>
          <mesh>
            <sphereGeometry args={[0.26, 8, 8]} />
            <meshStandardMaterial color="#678D69" roughness={0.9} />
          </mesh>
          <mesh position={[0.12, 0.2, 0.06]}>
            <sphereGeometry args={[0.14, 8, 8]} />
            <meshStandardMaterial color={flowerCols[i % flowerCols.length]} roughness={0.55} />
          </mesh>
          <mesh position={[-0.12, 0.22, -0.06]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color={flowerCols[(i + 1) % flowerCols.length]} roughness={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─── Tiered Marble Water Fountain ────────────────────────────────────────────
function WaterFountain({ position }: { position: [number, number, number] }) {
  const sprayRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (sprayRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 4) * 0.08;
      sprayRef.current.scale.set(1, s, 1);
    }
  });

  return (
    <group position={position}>
      {/* Outer basin */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.8, 3.0, 0.7, 24]} />
        <meshStandardMaterial color="#FFFCF8" roughness={0.4} />
      </mesh>
      {/* Water pool */}
      <mesh position={[0, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.55, 24]} />
        <meshPhysicalMaterial color="#8ECBE0" roughness={0.05} clearcoat={1} />
      </mesh>
      {/* Center pedestal */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.55, 1.8, 16]} />
        <meshStandardMaterial color="#F7EAE6" roughness={0.45} />
      </mesh>
      {/* Upper basin */}
      <mesh position={[0, 2.15, 0]} castShadow>
        <cylinderGeometry args={[1.35, 0.5, 0.45, 20]} />
        <meshStandardMaterial color="#FFFCF8" roughness={0.4} />
      </mesh>
      {/* Top finial + water plume */}
      <mesh ref={sprayRef} position={[0, 2.85, 0]}>
        <coneGeometry args={[0.35, 1.0, 12]} />
        <meshPhysicalMaterial color="#D6F0FA" transparent opacity={0.7} roughness={0.1} />
      </mesh>
      <pointLight position={[0, 2.5, 0]} color="#BCE6FA" intensity={0.9} distance={10} />
    </group>
  );
}

// ─── Background Ferris Wheel ─────────────────────────────────────────────────
function FerrisWheel({ position }: { position: [number, number, number] }) {
  const wheelRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.z = clock.getElapsedTime() * 0.16;
    }
  });

  return (
    <group position={position} rotation={[0, 0.35, 0]}>
      {/* Support A-frames */}
      {[-1.5, 1.5].map((z, i) => (
        <group key={i} position={[0, 0, z]}>
          <mesh position={[-3.5, 6.5, 0]} rotation={[0, 0, -0.28]}>
            <cylinderGeometry args={[0.22, 0.32, 14, 10]} />
            <meshStandardMaterial color="#D8B58A" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[3.5, 6.5, 0]} rotation={[0, 0, 0.28]}>
            <cylinderGeometry args={[0.22, 0.32, 14, 10]} />
            <meshStandardMaterial color="#D8B58A" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
      {/* Rotating wheel */}
      <group ref={wheelRef} position={[0, 12.8, 0]}>
        <mesh>
          <torusGeometry args={[10.5, 0.22, 10, 48]} />
          <meshStandardMaterial color="#D8B58A" emissive="#D8B58A" emissiveIntensity={0.35} metalness={0.8} roughness={0.2} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const gx = Math.cos(angle) * 10.5;
          const gy = Math.sin(angle) * 10.5;
          return (
            <group key={i}>
              <mesh position={[gx * 0.5, gy * 0.5, 0]} rotation={[0, 0, angle + Math.PI / 2]}>
                <cylinderGeometry args={[0.06, 0.06, 10.5, 6]} />
                <meshStandardMaterial color="#F7DDE3" />
              </mesh>
              <mesh position={[gx, gy, 0]}>
                <sphereGeometry args={[0.65, 10, 10]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#E9AAB9' : '#FFF7D6'}
                  emissive={i % 2 === 0 ? '#C77D91' : '#FFD57A'}
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

// ─── Background Carousel Pavilion ────────────────────────────────────────────
function CarouselPavilion({ position }: { position: [number, number, number] }) {
  const { awningPink } = getCarnivalTextures();
  const spinRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (spinRef.current) spinRef.current.rotation.y = clock.getElapsedTime() * 0.35;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[6.5, 6.8, 0.6, 24]} />
        <meshStandardMaterial color="#FFFCF8" roughness={0.6} />
      </mesh>
      <group ref={spinRef}>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 5.2, 2.8, Math.sin(a) * 5.2]}>
              <cylinderGeometry args={[0.08, 0.08, 4.6, 8]} />
              <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0, 6.6, 0]}>
        <coneGeometry args={[7.2, 3.2, 24]} />
        <meshStandardMaterial map={awningPink} roughness={0.65} />
      </mesh>
      <pointLight position={[0, 4.2, 0]} color="#FFE6A8" intensity={1.8} distance={22} />
    </group>
  );
}

// ─── Grand Entrance Arch ─────────────────────────────────────────────────────
function EntranceArch() {
  return (
    <group position={[0, 0, 28]}>
      {[-4.2, 4.2].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 2.8, 0]} castShadow>
            <cylinderGeometry args={[0.28, 0.36, 5.6, 14]} />
            <meshStandardMaterial color="#FFFCF8" roughness={0.5} />
          </mesh>
          <mesh position={[0, 5.8, 0]}>
            <sphereGeometry args={[0.38, 12, 12]} />
            <meshStandardMaterial color="#D8B58A" emissive="#D8B58A" emissiveIntensity={1.2} metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 5.4, 0]}>
        <torusGeometry args={[4.2, 0.18, 12, 36, Math.PI]} />
        <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

// ─── Final Road, Staircase, Signboard & Golden Door ──────────────────────────
function FinalDestination() {
  const { roadColor, roadBump } = getCarnivalTextures();
  return (
    <group>
      {/* Extended paved road */}
      <mesh position={[0, 0.02, -102]} receiveShadow>
        <boxGeometry args={[6.4, 0.06, 30]} />
        <meshStandardMaterial map={roadColor} bumpMap={roadBump} bumpScale={0.04} roughness={0.85} />
      </mesh>

      {/* Floral arch */}
      {[-3.4, 3.4].map((x, i) => (
        <mesh key={i} position={[x, 2.8, -98]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 5.6, 12]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[0, 5.6, -98]}>
        <torusGeometry args={[3.4, 0.22, 12, 32, Math.PI]} />
        <meshStandardMaterial color="#E9AAB9" roughness={0.6} />
      </mesh>

      {/* Golden Lanterns */}
      {[-94, -100, -106].map((z) =>
        (['left', 'right'] as const).map((side, j) => (
          <LampPost
            key={`${z}-${j}`}
            position={[side === 'left' ? -4.2 : 4.2, 0, z]}
            side={side}
          />
        ))
      )}

      {/* Signboard */}
      <group position={[0, 0, -106]}>
        {[-2.2, 2.2].map((x, i) => (
          <mesh key={i} position={[x, 2.6, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.14, 5.2, 10]} />
            <meshStandardMaterial color="#D8B58A" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
        <mesh position={[0, 5.4, 0]} castShadow>
          <boxGeometry args={[7.6, 1.6, 0.28]} />
          <meshStandardMaterial color="#FFFCF8" roughness={0.4} />
        </mesh>
        <Html position={[0, 5.4, 0.2]} center distanceFactor={20}>
          <div
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 14,
              fontWeight: 700,
              color: '#39232F',
              textAlign: 'center',
              whiteSpace: 'nowrap',
              letterSpacing: 1.8,
              pointerEvents: 'none',
              padding: '4px 12px',
            }}
          >
            {adventureConfig.signboardText}
          </div>
        </Html>
      </group>

      {/* Grand Golden Staircase */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, i * 0.4 + 0.2, -112 - i * 0.65]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 0.4, 1.3]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.45} roughness={0.35} />
        </mesh>
      ))}

      {/* Golden Door */}
      <group position={[0, 3.3, -118.2]}>
        <mesh castShadow>
          <boxGeometry args={[3.8, 6.2, 0.35]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <boxGeometry args={[3.0, 5.4, 0.08]} />
          <meshStandardMaterial color="#FFE9A3" emissive="#D8B58A" emissiveIntensity={0.8} metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
      <pointLight position={[0, 5.5, -116]} color="#FFD700" intensity={3} distance={18} />
    </group>
  );
}

// ─── Exported Environment ────────────────────────────────────────────────────
export function CarnivalEnvironment({
  finalDestinationUnlocked,
}: {
  finalDestinationUnlocked: boolean;
}) {
  const { roadColor, roadBump, sidewalkColor, grassColor } = getCarnivalTextures();

  const lampZPositions = [18, 2, -16, -34, -52, -70, -86];
  const flowerBedZ = [12, -4, -22, -40, -58, -76];

  const treeCoords: Array<{ pos: [number, number, number]; scale: number }> = [
    { pos: [-16, 0, 18], scale: 1.1 },
    { pos: [16, 0, 14], scale: 1.0 },
    { pos: [-18, 0, -6], scale: 1.25 },
    { pos: [18, 0, -24], scale: 1.15 },
    { pos: [-18, 0, -42], scale: 1.05 },
    { pos: [18, 0, -60], scale: 1.2 },
    { pos: [-18, 0, -78], scale: 1.1 },
    { pos: [17, 0, -94], scale: 1.0 },
    { pos: [-17, 0, -96], scale: 1.15 },
  ];

  return (
    <group>
      {/* Lush botanical grass terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -45]} receiveShadow>
        <planeGeometry args={[240, 280]} />
        <meshStandardMaterial map={grassColor} roughness={0.95} />
      </mesh>

      {/* Cobblestone boulevard */}
      <mesh position={[0, 0.02, -45]} receiveShadow>
        <boxGeometry args={[6.4, 0.06, 155]} />
        <meshStandardMaterial
          map={roadColor}
          bumpMap={roadBump}
          bumpScale={0.04}
          roughness={0.82}
        />
      </mesh>

      {/* Raised stone curbs & decorative sidewalks */}
      {[-4.4, 4.4].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 0.05, -45]} receiveShadow>
            <boxGeometry args={[2.3, 0.1, 155]} />
            <meshStandardMaterial map={sidewalkColor} roughness={0.78} />
          </mesh>
          {/* Rose-gold curb trim */}
          <mesh position={[x > 0 ? 3.25 : -3.25, 0.08, -45]}>
            <boxGeometry args={[0.14, 0.14, 155]} />
            <meshStandardMaterial color="#D8B58A" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Lamp posts & overhead garlands */}
      {lampZPositions.map((z) => (
        <group key={z}>
          <LampPost position={[-4.8, 0, z]} side="left" />
          <LampPost position={[4.8, 0, z]} side="right" />
          <OverheadGarland z={z} />
        </group>
      ))}

      {/* Flower beds along sidewalks */}
      {flowerBedZ.map((z, i) => (
        <group key={i}>
          <FlowerBed position={[-5.9, 0, z]} />
          <FlowerBed position={[5.9, 0, z]} />
        </group>
      ))}

      {/* Sculpted blossom trees */}
      {treeCoords.map((t, i) => (
        <BlossomTree key={i} position={t.pos} scale={t.scale} />
      ))}

      {/* Twin decorative water fountains */}
      <WaterFountain position={[-17, 0, -23]} />
      <WaterFountain position={[17, 0, -41]} />

      {/* Background Carnival Landmarks */}
      <EntranceArch />
      <FerrisWheel position={[-34, 0, -56]} />
      <CarouselPavilion position={[32, 0, -36]} />

      {/* Unlocked Final Destination */}
      {finalDestinationUnlocked && <FinalDestination />}
    </group>
  );
}
