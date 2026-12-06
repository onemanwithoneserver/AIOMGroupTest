import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface HoloProps {
  accentColor: string;
  reducedMotion: boolean;
}

function HoloOrbitalRings({ accentColor, reducedMotion }: HoloProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const innerMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerMatRef.current) {
      outerMatRef.current.color.lerp(targetColor, dt * 4.5);
      outerMatRef.current.emissive.lerp(targetColor, dt * 4.5);
    }
    if (innerMatRef.current) {
      innerMatRef.current.color.lerp(targetColor, dt * 4.5);
      innerMatRef.current.emissive.lerp(targetColor, dt * 4.5);
    }
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.z = t * 0.28;
      outerRef.current.rotation.x = 1.18 + Math.sin(t * 0.6) * 0.08;
      outerRef.current.rotation.y = Math.cos(t * 0.45) * 0.16;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * 0.42;
      innerRef.current.rotation.x = 1.32 + Math.cos(t * 0.7) * 0.09;
      innerRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group position={[0, -0.35, -0.4]}>
      <mesh ref={outerRef} rotation={[1.18, 0, 0]}>
        <torusGeometry args={[2.18, 0.016, 16, 120]} />
        <meshStandardMaterial
          ref={outerMatRef}
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.65}
          metalness={0.35}
          roughness={0.15}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh ref={innerRef} rotation={[1.32, 0.2, 0]}>
        <torusGeometry args={[1.72, 0.012, 16, 100]} />
        <meshStandardMaterial
          ref={innerMatRef}
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.8}
          metalness={0.4}
          roughness={0.1}
          transparent
          opacity={0.34}
        />
      </mesh>
    </group>
  );
}

function FloatingCrystalPrisms({ accentColor, reducedMotion }: HoloProps) {
  const mat1 = useRef<THREE.MeshPhysicalMaterial>(null);
  const mat2 = useRef<THREE.MeshPhysicalMaterial>(null);
  const mat3 = useRef<THREE.MeshPhysicalMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    [mat1, mat2, mat3].forEach((m) => {
      if (m.current) {
        m.current.color.lerp(targetColor, dt * 4);
        m.current.emissive.lerp(targetColor, dt * 4);
      }
    });
  });

  return (
    <group>
      <Float
        speed={reducedMotion ? 0 : 2.1}
        rotationIntensity={reducedMotion ? 0 : 1.1}
        floatIntensity={reducedMotion ? 0 : 0.7}
      >
        <mesh position={[-2.15, 0.75, 0.2]} scale={0.22}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            ref={mat1}
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.32}
            roughness={0.08}
            metalness={0.12}
            transmission={0.65}
            transparent
            opacity={0.72}
          />
        </mesh>
      </Float>

      <Float
        speed={reducedMotion ? 0 : 2.5}
        rotationIntensity={reducedMotion ? 0 : 1.3}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        <mesh position={[2.2, 0.55, -0.1]} scale={0.18}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            ref={mat2}
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.35}
            roughness={0.08}
            metalness={0.18}
            transmission={0.6}
            transparent
            opacity={0.68}
          />
        </mesh>
      </Float>

      <Float
        speed={reducedMotion ? 0 : 1.9}
        rotationIntensity={reducedMotion ? 0 : 0.9}
        floatIntensity={reducedMotion ? 0 : 0.65}
      >
        <mesh position={[-1.75, -0.75, 0.4]} scale={0.13}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            ref={mat3}
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.4}
            roughness={0.1}
            metalness={0.15}
            transparent
            opacity={0.62}
          />
        </mesh>
      </Float>
    </group>
  );
}

function RisingHoloMotes({ accentColor, reducedMotion }: HoloProps) {
  const count = 34;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  const seeds = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.4;
      const radius = 0.85 + ((i * 37) % 100) / 72;
      const speed = 0.28 + ((i * 19) % 10) * 0.035;
      const offset = ((i * 53) % 100) / 100;
      const size = 0.022 + ((i * 13) % 7) * 0.005;
      arr.push({ angle, radius, speed, offset, size });
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (matRef.current) {
      matRef.current.color.lerp(targetColor, Math.min(delta, 0.05) * 4.5);
    }
    if (!meshRef.current) return;
    const t = reducedMotion ? 0.5 : state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const life = (t * s.speed + s.offset) % 1;
      const a = s.angle + t * 0.25;
      const r = s.radius * (0.9 + Math.sin(life * Math.PI) * 0.18);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r * 0.55 - 0.35;
      const y = -1.15 + life * 2.8;
      const scale = s.size * Math.sin(life * Math.PI);
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(Math.max(0.001, scale));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial
        ref={matRef}
        color={accentColor}
        transparent
        opacity={0.62}
      />
    </instancedMesh>
  );
}

interface HeroHoloCanvasProps {
  accentColor: string;
  active: boolean;
  reducedMotion: boolean;
}

export default function HeroHoloCanvas({
  accentColor,
  active,
  reducedMotion,
}: HeroHoloCanvasProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active && !reducedMotion ? "always" : "demand"}
        camera={{ position: [0, 0.25, 5.4], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />
        <pointLight position={[-3, 2, 3]} intensity={1.1} color={accentColor} />
        <HoloOrbitalRings
          accentColor={accentColor}
          reducedMotion={reducedMotion}
        />
        <FloatingCrystalPrisms
          accentColor={accentColor}
          reducedMotion={reducedMotion}
        />
        <RisingHoloMotes
          accentColor={accentColor}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
