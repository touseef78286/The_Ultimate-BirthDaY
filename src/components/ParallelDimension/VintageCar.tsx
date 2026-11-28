import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { adventureConfig } from '../../config/adventure';
import type { AdventureProgress } from '../../utils/adventureState';

interface VintageCarProps {
  carRef: React.MutableRefObject<THREE.Group | null>;
  keyStateRef: React.MutableRefObject<Record<string, boolean>>;
  drivingMode: 'manual' | 'auto';
  adventureProgress: AdventureProgress;
  onNearStall: (index: number | null) => void;
  onReachStaircase: () => void;
}

const CAR_SPEED = 0.14;
const CAR_TURN_SPEED = 0.028;
const CAR_MAX_X = 2.6;
const STAIRCASE_Z = -110;
const STALL_PROXIMITY = 7.5;

const AUTO_WAYPOINTS = adventureConfig.stalls.map((s) => ({
  x: 0,
  z: s.position[2] - 1.5,
  stallIndex: s.id,
}));

function Wheel({
  position,
  steerRef,
  spinRef,
  isFront,
}: {
  position: [number, number, number];
  steerRef?: React.MutableRefObject<number>;
  spinRef: React.MutableRefObject<number>;
  isFront?: boolean;
}) {
  const steerGroupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (isFront && steerGroupRef.current && steerRef) {
      steerGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        steerGroupRef.current.rotation.y,
        steerRef.current,
        0.18
      );
    }
    if (spinGroupRef.current) {
      spinGroupRef.current.rotation.x = spinRef.current;
    }
  });

  return (
    <group position={position} ref={steerGroupRef}>
      <group ref={spinGroupRef}>
        {/* Rubber tire */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.24, 28]} />
          <meshStandardMaterial color="#24181E" roughness={0.85} metalness={0.05} />
        </mesh>
        {/* Outer tread torus */}
        <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.32, 0.1, 12, 28]} />
          <meshStandardMaterial color="#1D1318" roughness={0.9} />
        </mesh>
        {/* Classic whitewall ring */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.29, 0.29, 0.25, 24]} />
          <meshStandardMaterial color="#FFFCF8" roughness={0.45} />
        </mesh>
        {/* Rose-gold rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.21, 0.21, 0.26, 20]} />
          <meshStandardMaterial color="#D8B58A" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Hubcap center */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.28, 16]} />
          <meshStandardMaterial color="#F7DDE3" metalness={0.7} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

export function VintageCar({
  carRef,
  keyStateRef,
  drivingMode,
  adventureProgress,
  onNearStall,
  onReachStaircase,
}: VintageCarProps) {
  const velRef = useRef(0);
  const steerAngleRef = useRef(0);
  const wheelSpinRef = useRef(0);
  const autoWaypointRef = useRef(0);
  const reachedStaircaseRef = useRef(false);
  const camTargetRef = useRef(new THREE.Vector3(0, 5.5, 32));
  const lookTargetRef = useRef(new THREE.Vector3(0, 1.2, 20));
  const { camera } = useThree();

  // Sculpted vintage convertible side profile extruded across width
  const bodyGeo = useMemo(() => {
    const shape = new THREE.Shape();
    // Side silhouette (x = z-axis length, y = height). Front is +x, Rear is -x
    shape.moveTo(-2.3, 0.22);
    shape.lineTo(-2.2, 0.65);
    shape.quadraticCurveTo(-2.0, 0.86, -1.45, 0.88); // curved rear trunk
    shape.lineTo(-1.1, 0.88);
    shape.lineTo(-0.95, 0.62); // dip into open convertible cabin
    shape.lineTo(0.65, 0.62);
    shape.lineTo(0.82, 0.92); // cowl / hood base
    shape.quadraticCurveTo(1.65, 0.9, 2.25, 0.72); // classic sloped hood
    shape.quadraticCurveTo(2.42, 0.55, 2.38, 0.26); // rounded front nose
    shape.lineTo(1.9, 0.22);
    // Front wheel arch cutout
    shape.absarc(1.42, 0.24, 0.45, 0, Math.PI, false);
    shape.lineTo(-0.95, 0.22);
    // Rear wheel arch cutout
    shape.absarc(-1.42, 0.24, 0.45, 0, Math.PI, false);
    shape.lineTo(-2.3, 0.22);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.76,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 5,
      curveSegments: 24,
    });
    // Center along Z then rotate so +X (front) points to -Z (forward down road) or +Z
    // Our car faces +Z in local space when rotation.y = PI, or let's orient front to +Z:
    geo.translate(0, 0, -0.88);
    geo.rotateY(-Math.PI / 2); // now +X (front) -> +Z
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Curved front hood dome
  const hoodGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.82, 0.88);
    shape.quadraticCurveTo(1.58, 0.96, 2.24, 0.74);
    shape.lineTo(2.24, 0.7);
    shape.lineTo(0.82, 0.82);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.12,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 4,
    });
    geo.translate(0, 0, -0.56);
    geo.rotateY(-Math.PI / 2);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Curved bumpers
  const frontBumperGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.96, 0.3, 2.28),
      new THREE.Vector3(-0.55, 0.3, 2.48),
      new THREE.Vector3(0, 0.3, 2.52),
      new THREE.Vector3(0.55, 0.3, 2.48),
      new THREE.Vector3(0.96, 0.3, 2.28),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.055, 12, false);
  }, []);

  const rearBumperGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.95, 0.3, -2.26),
      new THREE.Vector3(-0.5, 0.3, -2.42),
      new THREE.Vector3(0, 0.3, -2.45),
      new THREE.Vector3(0.5, 0.3, -2.42),
      new THREE.Vector3(0.95, 0.3, -2.26),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.055, 12, false);
  }, []);

  useFrame(() => {
    const car = carRef.current;
    if (!car) return;

    const keys = keyStateRef.current;
    let targetSteer = 0;

    if (drivingMode === 'manual') {
      if (keys['ArrowUp'] || keys['w'] || keys['W']) {
        velRef.current = Math.min(velRef.current + 0.014, CAR_SPEED);
      } else if (keys['ArrowDown'] || keys['s'] || keys['S']) {
        velRef.current = Math.max(velRef.current - 0.014, -CAR_SPEED * 0.5);
      } else {
        velRef.current *= 0.9;
      }

      if (keys['ArrowLeft'] || keys['a'] || keys['A']) targetSteer = 0.38;
      if (keys['ArrowRight'] || keys['d'] || keys['D']) targetSteer = -0.38;

      if (Math.abs(velRef.current) > 0.005) {
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
          car.rotation.y += CAR_TURN_SPEED * Math.sign(velRef.current);
        }
        if (keys['ArrowRight'] || keys['d'] || keys['D']) {
          car.rotation.y -= CAR_TURN_SPEED * Math.sign(velRef.current);
        }
      }

      car.position.x += Math.sin(car.rotation.y) * velRef.current;
      car.position.z += Math.cos(car.rotation.y) * velRef.current;
      car.position.x = THREE.MathUtils.clamp(car.position.x, -CAR_MAX_X, CAR_MAX_X);
      car.position.z = THREE.MathUtils.clamp(car.position.z, -124, 26);
    } else {
      const wp = AUTO_WAYPOINTS[autoWaypointRef.current];
      const allDone = adventureProgress.completedStalls.every(Boolean);

      if (wp && !allDone) {
        const stallDone = adventureProgress.completedStalls[wp.stallIndex];
        if (!stallDone) {
          const dx = wp.x - car.position.x;
          const dz = wp.z - car.position.z;
          const dist = Math.sqrt(dx * dx + dz * dz);
          if (dist > 1.5) {
            const targetAngle = Math.atan2(dx, dz);
            car.rotation.y = THREE.MathUtils.lerp(car.rotation.y, targetAngle, 0.08);
            velRef.current = Math.min(velRef.current + 0.01, CAR_SPEED * 0.85);
            car.position.x += Math.sin(car.rotation.y) * velRef.current;
            car.position.z += Math.cos(car.rotation.y) * velRef.current;
          } else {
            velRef.current *= 0.82;
          }
        } else {
          autoWaypointRef.current = Math.min(autoWaypointRef.current + 1, AUTO_WAYPOINTS.length - 1);
        }
      } else if (adventureProgress.finalDestinationUnlocked) {
        const dx = 0 - car.position.x;
        const dz = STAIRCASE_Z - car.position.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist > 2) {
          const targetAngle = Math.atan2(dx, dz);
          car.rotation.y = THREE.MathUtils.lerp(car.rotation.y, targetAngle, 0.06);
          velRef.current = Math.min(velRef.current + 0.008, CAR_SPEED * 0.65);
          car.position.x += Math.sin(car.rotation.y) * velRef.current;
          car.position.z += Math.cos(car.rotation.y) * velRef.current;
        } else {
          velRef.current *= 0.9;
        }
      }
    }

    steerAngleRef.current = targetSteer;
    wheelSpinRef.current += velRef.current * 2.5;

    // Cinematic chase camera: follows behind car's heading smoothly without clipping
    const backOffset = new THREE.Vector3(0, 4.4, -9.8).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      car.rotation.y
    );
    const desiredCam = new THREE.Vector3(
      THREE.MathUtils.clamp(car.position.x + backOffset.x, -7.5, 7.5),
      Math.max(3.6, car.position.y + backOffset.y),
      car.position.z + backOffset.z
    );
    camTargetRef.current.lerp(desiredCam, 0.065);
    camera.position.copy(camTargetRef.current);

    const aheadOffset = new THREE.Vector3(0, 1.3, 4.5).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      car.rotation.y
    );
    const desiredLook = new THREE.Vector3(
      car.position.x + aheadOffset.x * 0.5,
      car.position.y + 1.3,
      car.position.z + aheadOffset.z
    );
    lookTargetRef.current.lerp(desiredLook, 0.08);
    camera.lookAt(lookTargetRef.current);

    // Stall proximity check
    let nearest: number | null = null;
    let nearestDist = STALL_PROXIMITY;
    adventureConfig.stalls.forEach((stall, i) => {
      const dx = car.position.x - stall.position[0];
      const dz = car.position.z - stall.position[2];
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = i;
      }
    });
    onNearStall(nearest);

    // Staircase trigger
    if (!reachedStaircaseRef.current && adventureProgress.finalDestinationUnlocked) {
      const dz = car.position.z - STAIRCASE_Z;
      if (Math.abs(dz) < 5) {
        reachedStaircaseRef.current = true;
        onReachStaircase();
      }
    }
  });

  const paintMaterial = (
    <meshPhysicalMaterial
      color="#F3B8C8"
      roughness={0.18}
      metalness={0.22}
      clearcoat={1}
      clearcoatRoughness={0.08}
      reflectivity={0.95}
    />
  );

  const roseGoldMaterial = (
    <meshStandardMaterial color="#D8B58A" metalness={0.9} roughness={0.16} />
  );

  return (
    <group ref={carRef} position={[0, 0.16, 22]} rotation={[0, Math.PI, 0]}>
      {/* Sculpted Main Body */}
      <mesh geometry={bodyGeo} castShadow receiveShadow>
        {paintMaterial}
      </mesh>

      {/* Raised Curved Hood */}
      <mesh geometry={hoodGeo} castShadow receiveShadow>
        {paintMaterial}
      </mesh>

      {/* Interior Floor & Tub */}
      <mesh position={[0, 0.34, -0.15]} receiveShadow>
        <boxGeometry args={[1.55, 0.14, 1.65]} />
        <meshStandardMaterial color="#4A2A37" roughness={0.85} />
      </mesh>

      {/* Cream Leather Bucket Seats (Left & Right) */}
      {[-0.38, 0.38].map((x, idx) => (
        <group key={idx} position={[x, 0.48, -0.42]}>
          {/* Seat cushion */}
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.16, 0.56]} />
            <meshStandardMaterial color="#FFFCF8" roughness={0.55} />
          </mesh>
          {/* Seat backrest */}
          <mesh position={[0, 0.32, -0.24]} rotation={[-0.18, 0, 0]} castShadow>
            <boxGeometry args={[0.54, 0.58, 0.14]} />
            <meshStandardMaterial color="#FFFCF8" roughness={0.55} />
          </mesh>
          {/* Headrest */}
          <mesh position={[0, 0.66, -0.3]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.16, 12]} />
            <meshStandardMaterial color="#F7DDE3" roughness={0.45} />
          </mesh>
        </group>
      ))}

      {/* Dashboard & Steering Wheel */}
      <mesh position={[0, 0.72, 0.62]} castShadow>
        <boxGeometry args={[1.55, 0.26, 0.22]} />
        <meshStandardMaterial color="#39232F" roughness={0.5} />
      </mesh>
      {/* Rose-gold dashboard trim & dials */}
      {[-0.45, -0.25, 0.38].map((x, i) => (
        <mesh key={i} position={[x, 0.74, 0.5]}>
          <cylinderGeometry args={[0.06, 0.06, 0.03, 16]} />
          {roseGoldMaterial}
        </mesh>
      ))}
      {/* Steering wheel (driver left side) */}
      <group position={[0.38, 0.84, 0.34]} rotation={[0.55, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.17, 0.022, 10, 24]} />
          <meshStandardMaterial color="#39232F" roughness={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.04, 12]} />
          {roseGoldMaterial}
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.32, 8]} />
          {roseGoldMaterial}
        </mesh>
      </group>

      {/* Raked Windshield Frame + Tinted Glass */}
      <group position={[0, 1.08, 0.78]} rotation={[-0.42, 0, 0]}>
        {/* Glass */}
        <mesh>
          <boxGeometry args={[1.58, 0.46, 0.03]} />
          <meshPhysicalMaterial
            color="#E8F4FA"
            transparent
            opacity={0.38}
            roughness={0.05}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>
        {/* Top frame */}
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[1.66, 0.045, 0.05]} />
          {roseGoldMaterial}
        </mesh>
        {/* Side pillars */}
        {[-0.81, 0.81].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]}>
            <boxGeometry args={[0.045, 0.48, 0.05]} />
            {roseGoldMaterial}
          </mesh>
        ))}
      </group>

      {/* Side Trim Strips & Door Handles */}
      {[-0.98, 0.98].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 0.64, 0]}>
            <boxGeometry args={[0.03, 0.045, 3.3]} />
            {roseGoldMaterial}
          </mesh>
          {/* Door handle */}
          <mesh position={[x * 1.01, 0.72, -0.35]}>
            <boxGeometry args={[0.04, 0.035, 0.16]} />
            {roseGoldMaterial}
          </mesh>
          {/* Side mirror */}
          <mesh position={[x * 0.96, 0.96, 0.65]}>
            <sphereGeometry args={[0.075, 12, 12]} />
            {roseGoldMaterial}
          </mesh>
        </group>
      ))}

      {/* Classic Front Grille */}
      <mesh position={[0, 0.54, 2.38]}>
        <boxGeometry args={[0.78, 0.34, 0.08]} />
        <meshStandardMaterial color="#39232F" roughness={0.6} />
      </mesh>
      {[-0.28, -0.14, 0, 0.14, 0.28].map((x, i) => (
        <mesh key={i} position={[x, 0.54, 2.41]}>
          <boxGeometry args={[0.025, 0.32, 0.06]} />
          {roseGoldMaterial}
        </mesh>
      ))}

      {/* Curved Front & Rear Bumpers */}
      <mesh geometry={frontBumperGeo}>{roseGoldMaterial}</mesh>
      <mesh geometry={rearBumperGeo}>{roseGoldMaterial}</mesh>

      {/* Detailed Round Headlights */}
      {[-0.72, 0.72].map((x, i) => (
        <group key={i} position={[x, 0.66, 2.28]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.12, 20]} />
            {roseGoldMaterial}
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial
              color="#FFF9E0"
              emissive="#FFE69A"
              emissiveIntensity={2.2}
            />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 0.7, 2.9]} color="#FFE8B0" intensity={1.8} distance={16} />

      {/* Ruby Taillights */}
      {[-0.74, 0.74].map((x, i) => (
        <group key={i} position={[x, 0.64, -2.26]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.12, 0.08, 16]} />
            {roseGoldMaterial}
          </mesh>
          <mesh position={[0, 0, -0.04]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial
              color="#FF5577"
              emissive="#FF2E5B"
              emissiveIntensity={2}
            />
          </mesh>
        </group>
      ))}

      {/* Twin Exhaust Tips */}
      {[-0.45, 0.45].map((x, i) => (
        <mesh key={i} position={[x, 0.22, -2.38]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.18, 12]} />
          {roseGoldMaterial}
        </mesh>
      ))}

      {/* 4 Wheels with Whitewalls, Steering & Spin */}
      <Wheel position={[-0.96, 0.24, 1.42]} steerRef={steerAngleRef} spinRef={wheelSpinRef} isFront />
      <Wheel position={[0.96, 0.24, 1.42]} steerRef={steerAngleRef} spinRef={wheelSpinRef} isFront />
      <Wheel position={[-0.96, 0.24, -1.42]} spinRef={wheelSpinRef} />
      <Wheel position={[0.96, 0.24, -1.42]} spinRef={wheelSpinRef} />
    </group>
  );
}
