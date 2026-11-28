import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sky, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { AdventureProgress } from '../../utils/adventureState';
import { VintageCar } from './VintageCar';
import { CarnivalEnvironment } from './CarnivalEnvironment';
import { CarnivalStalls } from './CarnivalStalls';

// ─── Controlled Bloom & ACES Tone Mapping Post-Processing ────────────────────
function BloomPostProcessing({ enabled }: { enabled: boolean }) {
  const { gl, scene, camera, size } = useThree();

  const composer = useMemo(() => {
    if (!enabled) return null;
    try {
      const comp = new EffectComposer(gl);
      comp.setSize(size.width, size.height);
      comp.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(
        new THREE.Vector2(size.width, size.height),
        0.28, // subtle luxury glow
        0.55, // soft radius
        0.88  // high threshold so only lights/emissives bloom
      );
      comp.addPass(bloom);
      comp.addPass(new OutputPass());
      return comp;
    } catch {
      return null;
    }
  }, [enabled, gl, scene, camera, size.width, size.height]);

  useEffect(() => {
    return () => {
      composer?.dispose();
    };
  }, [composer]);

  useFrame(() => {
    if (composer && enabled) {
      composer.render();
    }
  }, 1);

  return null;
}

// ─── Main Scene ──────────────────────────────────────────────────────────────
interface SceneProps {
  adventureProgress: AdventureProgress;
  drivingMode: 'manual' | 'auto';
  keyStateRef: React.MutableRefObject<Record<string, boolean>>;
  nearbyStall: number | null;
  highQuality: boolean;
  onNearStall: (index: number | null) => void;
  onReachStaircase: () => void;
}

function Scene({
  adventureProgress,
  drivingMode,
  keyStateRef,
  nearbyStall,
  highQuality,
  onNearStall,
  onReachStaircase,
}: SceneProps) {
  const carRef = useRef<THREE.Group | null>(null);

  return (
    <>
      {/* Twilight-Rose Sky & Stars */}
      <Sky
        distance={450000}
        sunPosition={[40, 14, -80]}
        inclination={0.48}
        azimuth={0.25}
        mieCoefficient={0.008}
        mieDirectionalG={0.82}
        rayleigh={1.4}
        turbidity={6}
      />
      <Stars radius={120} depth={50} count={1200} factor={3} saturation={0.3} fade speed={0.4} />

      {/* Atmospheric Floating Golden & Blush Petals */}
      <Sparkles
        count={highQuality ? 160 : 60}
        scale={[60, 14, 150]}
        position={[0, 5, -45]}
        size={2.6}
        speed={0.35}
        color="#F7DDE3"
        opacity={0.7}
      />
      <Sparkles
        count={highQuality ? 90 : 30}
        scale={[50, 12, 150]}
        position={[0, 4, -45]}
        size={2.2}
        speed={0.25}
        color="#D8B58A"
        opacity={0.65}
      />

      {/* Cinematic Reflections Environment */}
      <Environment resolution={highQuality ? 256 : 64}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFE3C2"
          position={[15, 12, -20]}
          scale={[30, 12, 1]}
          target={[0, 0, -20]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#F7DDE3"
          position={[-18, 10, 10]}
          scale={[25, 10, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#FFFCF8"
          position={[0, 20, -40]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={20}
        />
      </Environment>

      {/* Cinematic Lighting Rig */}
      <ambientLight intensity={0.38} color="#FFF5F5" />
      <hemisphereLight args={['#FFEAF0', '#705460', 0.6]} />
      <directionalLight
        position={[24, 34, 18]}
        intensity={1.45}
        color="#FFE4C8"
        castShadow={highQuality}
        shadow-mapSize={highQuality ? [2048, 2048] : [512, 512]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={220}
        shadow-camera-left={-75}
        shadow-camera-right={75}
        shadow-camera-top={75}
        shadow-camera-bottom={-140}
      />

      {/* Detailed Fantasy Carnival Environment */}
      <CarnivalEnvironment finalDestinationUnlocked={adventureProgress.finalDestinationUnlocked} />

      {/* 6 Individually Modelled Carnival Stalls */}
      <CarnivalStalls
        completedStalls={adventureProgress.completedStalls}
        nearbyStall={nearbyStall}
      />

      {/* Sculpted Vintage Pink Convertible */}
      <VintageCar
        carRef={carRef}
        keyStateRef={keyStateRef}
        drivingMode={drivingMode}
        adventureProgress={adventureProgress}
        onNearStall={onNearStall}
        onReachStaircase={onReachStaircase}
      />

      {/* Depth Fog */}
      <fog attach="fog" args={['#F5E1E8', 58, 195]} />

      {/* Controlled Bloom */}
      <BloomPostProcessing enabled={highQuality} />
    </>
  );
}

// ─── Exported WorldScene ─────────────────────────────────────────────────────
export interface WorldSceneProps {
  adventureProgress: AdventureProgress;
  drivingMode: 'manual' | 'auto';
  keyStateRef: React.MutableRefObject<Record<string, boolean>>;
  nearbyStall?: number | null;
  highQuality?: boolean;
  onNearStall: (index: number | null) => void;
  onReachStaircase: () => void;
}

export function WorldScene({
  adventureProgress,
  drivingMode,
  keyStateRef,
  nearbyStall = null,
  highQuality = true,
  onNearStall,
  onReachStaircase,
}: WorldSceneProps) {
  return (
    <Canvas
      shadows={highQuality ? 'soft' : false}
      dpr={highQuality ? [1, 2] : [1, 1.25]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      camera={{ fov: 56, near: 0.1, far: 450, position: [0, 5.5, 32] }}
      style={{ width: '100%', height: '100%', background: '#F5E1E8' }}
    >
      <Scene
        adventureProgress={adventureProgress}
        drivingMode={drivingMode}
        keyStateRef={keyStateRef}
        nearbyStall={nearbyStall}
        highQuality={highQuality}
        onNearStall={onNearStall}
        onReachStaircase={onReachStaircase}
      />
    </Canvas>
  );
}
