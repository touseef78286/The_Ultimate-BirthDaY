import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { adventureConfig } from '../../config/adventure';
import { getCarnivalTextures } from './textures';

interface StallProps {
  completed: boolean;
  isNearby: boolean;
}

function StallSign({
  title,
  emoji,
  completed,
  isNearby,
  y = 6.3,
}: {
  title: string;
  emoji: string;
  completed: boolean;
  isNearby: boolean;
  y?: number;
}) {
  return (
    <>
      <Html position={[0, y, 0]} center distanceFactor={22}>
        <div
          style={{
            background: completed
              ? 'rgba(216, 181, 138, 0.96)'
              : isNearby
                ? 'rgba(169, 79, 105, 0.95)'
                : 'rgba(255, 252, 248, 0.92)',
            border: `1.5px solid ${completed ? '#D8B58A' : '#E9AAB9'}`,
            borderRadius: 14,
            padding: '6px 14px',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            boxShadow: '0 6px 20px rgba(57,35,47,0.22)',
            transition: 'all 0.25s ease',
          }}
        >
          <div style={{ fontSize: 18, lineHeight: 1.1 }}>{emoji}</div>
          <div
            style={{
              fontSize: 11,
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: 700,
              color: isNearby && !completed ? '#FFFCF8' : '#39232F',
              letterSpacing: 1,
            }}
          >
            {title} {completed ? '✓' : ''}
          </div>
        </div>
      </Html>
      {completed && (
        <mesh position={[0, y + 0.85, 0]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#D8B58A"
            emissive="#D8B58A"
            emissiveIntensity={2.2}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      )}
    </>
  );
}

// ─── 1. BALLOON FESTIVAL ─────────────────────────────────────────────────────
function BalloonFestivalStall({ completed, isNearby }: StallProps) {
  const { awningPink, woodColor } = getCarnivalTextures();
  const balloonsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!balloonsRef.current) return;
    const t = clock.getElapsedTime();
    balloonsRef.current.children.forEach((child, i) => {
      child.position.y += Math.sin(t * 2 + i) * 0.0018;
    });
  });

  const balloonColors = ['#F7DDE3', '#E9AAB9', '#D8B58A', '#C77D91', '#FFFCF8'];

  return (
    <group>
      {/* Stone & wood platform */}
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[7.4, 0.3, 6.2]} />
        <meshStandardMaterial color="#EFE0DA" roughness={0.85} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2.3, -2.4]} castShadow receiveShadow>
        <boxGeometry args={[6.8, 4.1, 0.35]} />
        <meshStandardMaterial color="#FFF5F5" roughness={0.75} />
      </mesh>
      {/* Side walls */}
      {[-3.25, 3.25].map((x, i) => (
        <mesh key={i} position={[x, 2.3, -0.5]} castShadow>
          <boxGeometry args={[0.3, 4.1, 4.1]} />
          <meshStandardMaterial color="#F7DDE3" roughness={0.8} />
        </mesh>
      ))}
      {/* Corner columns */}
      {[[-3.2, 2.5], [3.2, 2.5]].map(([x, z], i) => (
        <mesh key={i} position={[x, 2.3, z]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 4.2, 16]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
      {/* Front serving counter */}
      <mesh position={[0, 0.85, 2.3]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 1.1, 0.9]} />
        <meshStandardMaterial map={woodColor} roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.45, 2.3]} castShadow>
        <boxGeometry args={[6.7, 0.12, 1.15]} />
        <meshStandardMaterial color="#FFFCF8" roughness={0.4} />
      </mesh>
      {/* Sloped striped canopy roof */}
      <mesh position={[0, 4.8, 0.2]} rotation={[0.18, 0, 0]} castShadow>
        <boxGeometry args={[7.6, 0.22, 6.6]} />
        <meshStandardMaterial map={awningPink} roughness={0.7} />
      </mesh>
      {/* Decorative balloon clusters on back target board */}
      <group ref={balloonsRef}>
        {Array.from({ length: 10 }).map((_, i) => {
          const bx = -2.2 + (i % 5) * 1.1;
          const by = 2.0 + Math.floor(i / 5) * 1.15;
          return (
            <group key={i} position={[bx, by, -1.9]}>
              <mesh castShadow>
                <sphereGeometry args={[0.32, 16, 16]} />
                <meshPhysicalMaterial
                  color={balloonColors[i % balloonColors.length]}
                  roughness={0.2}
                  clearcoat={0.8}
                />
              </mesh>
              <mesh position={[0, -0.5, 0]}>
                <cylinderGeometry args={[0.01, 0.01, 0.55, 6]} />
                <meshStandardMaterial color="#D8B58A" />
              </mesh>
            </group>
          );
        })}
      </group>
      {/* Marquee bulbs */}
      {[-2.8, -1.4, 0, 1.4, 2.8].map((x, i) => (
        <mesh key={i} position={[x, 4.35, 3.05]}>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial color="#FFF7D6" emissive="#FFD97D" emissiveIntensity={2.4} />
        </mesh>
      ))}
      <pointLight position={[0, 3.6, 1.8]} color="#FFE6B3" intensity={1.4} distance={12} />
      <StallSign title="The Balloon Festival" emoji="🎈" completed={completed} isNearby={isNearby} />
    </group>
  );
}

// ─── 2. RING OF WISHES ───────────────────────────────────────────────────────
function RingOfWishesStall({ completed, isNearby }: StallProps) {
  const { awningGold, woodColor } = getCarnivalTextures();
  return (
    <group>
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[7.2, 0.3, 6.0]} />
        <meshStandardMaterial color="#EFE0DA" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.25, -2.3]} castShadow>
        <boxGeometry args={[6.6, 4.0, 0.3]} />
        <meshStandardMaterial color="#FBEAEC" roughness={0.75} />
      </mesh>
      {/* Front counter */}
      <mesh position={[0, 0.8, 2.15]} castShadow>
        <boxGeometry args={[6.2, 1.0, 0.85]} />
        <meshStandardMaterial map={woodColor} roughness={0.65} />
      </mesh>
      {/* Stepped bottle & ring-toss table */}
      <mesh position={[0, 0.75, -0.6]} castShadow>
        <boxGeometry args={[4.4, 0.9, 1.8]} />
        <meshStandardMaterial map={woodColor} roughness={0.65} />
      </mesh>
      {/* Glass bottles on stand */}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => (
        <group key={i} position={[x, 1.48, -0.6]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.14, 0.45, 12]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? '#E9AAB9' : '#D8B58A'}
              roughness={0.1}
              transmission={0.4}
              transparent
              opacity={0.88}
            />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.045, 0.08, 0.18, 10]} />
            <meshStandardMaterial color="#FFFCF8" roughness={0.2} />
          </mesh>
        </group>
      ))}
      {/* Glowing golden rings */}
      {[-1.1, 0, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 1.38, 2.15]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.035, 10, 24]} />
          <meshStandardMaterial color="#D8B58A" emissive="#D8B58A" emissiveIntensity={1.1} metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
      {/* Four corner posts + pitched gold awning */}
      {[[-3.1, 2.3], [3.1, 2.3], [-3.1, -2.2], [3.1, -2.2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 2.3, z]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 4.3, 12]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.6} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 4.75, 0]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[7.4, 0.2, 6.2]} />
        <meshStandardMaterial map={awningGold} roughness={0.65} />
      </mesh>
      <pointLight position={[0, 3.8, 1.0]} color="#FFE29A" intensity={1.5} distance={12} />
      <StallSign title="The Ring of Wishes" emoji="💍" completed={completed} isNearby={isNearby} />
    </group>
  );
}

// ─── 3. DUCKY POND ───────────────────────────────────────────────────────────
function DuckyPondStall({ completed, isNearby }: StallProps) {
  const { woodColor } = getCarnivalTextures();
  const ducksRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ducksRef.current) return;
    const t = clock.getElapsedTime();
    ducksRef.current.children.forEach((duck, i) => {
      duck.position.y = 0.42 + Math.sin(t * 2.2 + i * 1.4) * 0.05;
      duck.rotation.y = t * 0.35 + i * 1.2;
    });
  });

  const duckSpecs = [
    { x: -1.1, z: -0.5, gold: false },
    { x: 0.9, z: -0.8, gold: true },
    { x: 0.2, z: 0.9, gold: false },
    { x: -1.3, z: 0.7, gold: false },
  ];

  return (
    <group>
      {/* Stone rim */}
      <mesh position={[0, 0.32, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.7, 3.9, 0.64, 24]} />
        <meshStandardMaterial color="#EFE0DA" roughness={0.8} />
      </mesh>
      {/* Shimmering water */}
      <mesh position={[0, 0.46, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.35, 32]} />
        <meshPhysicalMaterial
          color="#8AC4DA"
          roughness={0.08}
          metalness={0.1}
          clearcoat={1}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Wooden boardwalk pier */}
      <mesh position={[0, 0.52, 2.75]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.16, 1.5]} />
        <meshStandardMaterial map={woodColor} roughness={0.7} />
      </mesh>
      {/* Lily pads */}
      {[[-1.8, -1.2], [1.6, 1.1], [1.9, -0.3]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.48, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.32, 16]} />
          <meshStandardMaterial color="#6D9870" roughness={0.8} />
        </mesh>
      ))}
      {/* Sculpted 3D Ducks */}
      <group ref={ducksRef}>
        {duckSpecs.map((d, i) => (
          <group key={i} position={[d.x, 0.45, d.z]}>
            {/* Body */}
            <mesh scale={[1.2, 0.85, 0.95]} castShadow>
              <sphereGeometry args={[0.24, 14, 14]} />
              <meshStandardMaterial
                color={d.gold ? '#FFD966' : '#FFE875'}
                emissive={d.gold ? '#D8B58A' : '#000000'}
                emissiveIntensity={d.gold ? 0.6 : 0}
                roughness={0.35}
              />
            </mesh>
            {/* Head */}
            <mesh position={[0.16, 0.22, 0]} castShadow>
              <sphereGeometry args={[0.14, 12, 12]} />
              <meshStandardMaterial color={d.gold ? '#FFD966' : '#FFE875'} roughness={0.35} />
            </mesh>
            {/* Beak */}
            <mesh position={[0.29, 0.2, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[0.05, 0.12, 8]} />
              <meshStandardMaterial color="#E87D4B" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Overhead lantern arch */}
      {[-2.8, 2.8].map((x, i) => (
        <mesh key={i} position={[x, 2.4, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 4.4, 10]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 4.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 5.8, 10]} />
        <meshStandardMaterial color="#D8B58A" metalness={0.6} roughness={0.3} />
      </mesh>
      <pointLight position={[0, 3.8, 0]} color="#CBEBFF" intensity={1.2} distance={11} />
      <StallSign title="The Ducky Pond" emoji="🦆" completed={completed} isNearby={isNearby} y={5.6} />
    </group>
  );
}

// ─── 4. MEMORY MAZE ──────────────────────────────────────────────────────────
function MemoryMazeStall({ completed, isNearby }: StallProps) {
  const starsRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!starsRef.current) return;
    const t = clock.getElapsedTime();
    starsRef.current.children.forEach((star, i) => {
      star.rotation.y = t * 1.4 + i;
      star.position.y = 2.6 + Math.sin(t * 2 + i) * 0.2;
    });
  });

  return (
    <group>
      {/* Stone courtyard base */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[7.4, 0.2, 6.8]} />
        <meshStandardMaterial color="#E8D8D2" roughness={0.9} />
      </mesh>
      {/* Hedge maze walls */}
      {[
        { pos: [-2.8, 1.15, 0], size: [0.9, 2.1, 5.6] },
        { pos: [2.8, 1.15, 0], size: [0.9, 2.1, 5.6] },
        { pos: [0, 1.15, -2.6], size: [6.4, 2.1, 0.9] },
        { pos: [-1.1, 1.0, -0.5], size: [2.2, 1.8, 0.8] },
        { pos: [1.1, 1.0, 0.9], size: [2.2, 1.8, 0.8] },
      ].map((w, i) => (
        <mesh key={i} position={w.pos as [number, number, number]} castShadow receiveShadow>
          <boxGeometry args={w.size as [number, number, number]} />
          <meshStandardMaterial color="#5E8262" roughness={0.92} />
        </mesh>
      ))}
      {/* Pink roses on hedges */}
      {[[-2.3, 1.6, 1.6], [2.3, 1.5, 1.8], [-1.5, 1.7, -2.1], [1.6, 1.6, -2.1], [0, 1.9, -2.1]].map(
        (pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.2, 10, 10]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#E9AAB9' : '#F7DDE3'} roughness={0.6} />
          </mesh>
        )
      )}
      {/* Entrance rose archway */}
      {[-1.4, 1.4].map((x, i) => (
        <mesh key={i} position={[x, 1.7, 2.8]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 3.4, 10]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 3.4, 2.8]} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.4, 0.12, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#6D9470" roughness={0.85} />
      </mesh>
      {/* Floating glowing stars */}
      <group ref={starsRef}>
        {[-1.5, 0, 1.5].map((x, i) => (
          <mesh key={i} position={[x, 2.6, -0.6 + (i % 2) * 1.2]}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial
              color="#FFE28A"
              emissive="#D8B58A"
              emissiveIntensity={2.2}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
      <pointLight position={[0, 3.2, 0]} color="#FFE8A3" intensity={1.3} distance={12} />
      <StallSign title="The Memory Maze" emoji="⭐" completed={completed} isNearby={isNearby} y={5.3} />
    </group>
  );
}

// ─── 5. STAR CATCHER ─────────────────────────────────────────────────────────
function StarCatcherStall({ completed, isNearby }: StallProps) {
  const mobileRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (mobileRef.current) {
      mobileRef.current.rotation.y = clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group>
      {/* Midnight-plum plinth */}
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.6, 3.8, 0.36, 20]} />
        <meshStandardMaterial color="#39232F" roughness={0.7} />
      </mesh>
      {/* Observatory pillars */}
      {[-2.4, 2.4].map((x, i) => (
        <mesh key={i} position={[x, 2.2, 1.6]} castShadow>
          <cylinderGeometry args={[0.13, 0.16, 4.0, 12]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      {/* Back crescent wall */}
      <mesh position={[0, 2.2, -1.8]} castShadow>
        <boxGeometry args={[5.8, 4.0, 0.3]} />
        <meshStandardMaterial color="#2D1A28" roughness={0.75} />
      </mesh>
      {/* Observatory dome */}
      <mesh position={[0, 4.2, -0.2]} castShadow>
        <sphereGeometry args={[3.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#39232F" metalness={0.35} roughness={0.45} />
      </mesh>
      {/* Velvet counter */}
      <mesh position={[0, 0.85, 1.8]} castShadow>
        <boxGeometry args={[4.4, 1.0, 0.8]} />
        <meshStandardMaterial color="#A94F69" roughness={0.8} />
      </mesh>
      {/* Rotating star mobile */}
      <group ref={mobileRef} position={[0, 2.9, 0.5]}>
        {[[-1.1, 0, 0], [0, 0.4, 0.6], [1.1, -0.1, -0.4]].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#FFF3B0" emissive="#FFD56B" emissiveIntensity={2.5} />
          </mesh>
        ))}
      </group>
      <pointLight position={[0, 3.3, 0.6]} color="#FFD87D" intensity={1.8} distance={14} />
      <StallSign title="The Star Catcher" emoji="✨" completed={completed} isNearby={isNearby} y={6.6} />
    </group>
  );
}

// ─── 6. MAGIC GIFT SHOP ──────────────────────────────────────────────────────
function MagicGiftShopStall({ completed, isNearby }: StallProps) {
  const { awningPink } = getCarnivalTextures();
  const keyRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (keyRef.current) {
      const t = clock.getElapsedTime();
      keyRef.current.rotation.y = t * 1.1;
      keyRef.current.position.y = 5.6 + Math.sin(t * 2) * 0.18;
    }
  });

  return (
    <group>
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[7.2, 0.3, 6.0]} />
        <meshStandardMaterial color="#FFFCF8" roughness={0.6} />
      </mesh>
      {/* Boutique building */}
      <mesh position={[0, 2.35, -0.5]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 4.2, 4.4]} />
        <meshStandardMaterial color="#FBEAEC" roughness={0.65} />
      </mesh>
      {/* Gold trim cornice */}
      <mesh position={[0, 4.45, -0.5]}>
        <boxGeometry args={[6.8, 0.25, 4.8]} />
        <meshStandardMaterial color="#D8B58A" metalness={0.8} roughness={0.22} />
      </mesh>
      {/* Striped boutique awning */}
      <mesh position={[0, 3.6, 2.2]} rotation={[0.35, 0, 0]} castShadow>
        <boxGeometry args={[6.4, 0.14, 1.8]} />
        <meshStandardMaterial map={awningPink} roughness={0.65} />
      </mesh>
      {/* Display window */}
      <mesh position={[0, 2.1, 1.72]}>
        <boxGeometry args={[4.4, 2.0, 0.08]} />
        <meshPhysicalMaterial color="#FFF7F8" transparent opacity={0.45} roughness={0.05} clearcoat={1} />
      </mesh>
      {/* 3D Wrapped Gift Boxes */}
      {[
        { pos: [-1.4, 0.7, 2.3], size: [0.85, 0.85, 0.85], color: '#E9AAB9' },
        { pos: [0, 0.85, 2.35], size: [1.05, 1.1, 1.05], color: '#A94F69' },
        { pos: [1.4, 0.65, 2.3], size: [0.78, 0.78, 0.78], color: '#F7DDE3' },
      ].map((g, i) => (
        <group key={i} position={g.pos as [number, number, number]}>
          <mesh castShadow>
            <boxGeometry args={g.size as [number, number, number]} />
            <meshStandardMaterial color={g.color} roughness={0.45} />
          </mesh>
          {/* Gold ribbon */}
          <mesh>
            <boxGeometry args={[g.size[0] + 0.04, g.size[1] + 0.04, 0.12]} />
            <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.12, g.size[1] + 0.04, g.size[2] + 0.04]} />
            <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
      {/* Floating Golden Key */}
      <mesh ref={keyRef} position={[0, 5.6, 0]}>
        <torusGeometry args={[0.42, 0.08, 12, 24]} />
        <meshStandardMaterial color="#D8B58A" emissive="#D8B58A" emissiveIntensity={1.6} metalness={0.9} roughness={0.15} />
      </mesh>
      <pointLight position={[0, 3.2, 2.4]} color="#FFE5B8" intensity={1.5} distance={12} />
      <StallSign title="The Magic Gift Shop" emoji="🎁" completed={completed} isNearby={isNearby} y={6.6} />
    </group>
  );
}

// ─── Exported Wrapper ────────────────────────────────────────────────────────
export function CarnivalStalls({
  completedStalls,
  nearbyStall,
}: {
  completedStalls: boolean[];
  nearbyStall: number | null;
}) {
  return (
    <>
      {adventureConfig.stalls.map((stall, i) => {
        // Rotate left-side stalls to face +X (toward road), right-side stalls to face -X
        const rotY = stall.side === 'left' ? Math.PI / 2 : -Math.PI / 2;
        const completed = completedStalls[i] ?? false;
        const isNearby = nearbyStall === i;

        return (
          <group key={stall.id} position={stall.position} rotation={[0, rotY, 0]}>
            {i === 0 && <BalloonFestivalStall completed={completed} isNearby={isNearby} />}
            {i === 1 && <RingOfWishesStall completed={completed} isNearby={isNearby} />}
            {i === 2 && <DuckyPondStall completed={completed} isNearby={isNearby} />}
            {i === 3 && <MemoryMazeStall completed={completed} isNearby={isNearby} />}
            {i === 4 && <StarCatcherStall completed={completed} isNearby={isNearby} />}
            {i === 5 && <MagicGiftShopStall completed={completed} isNearby={isNearby} />}
          </group>
        );
      })}
    </>
  );
}
