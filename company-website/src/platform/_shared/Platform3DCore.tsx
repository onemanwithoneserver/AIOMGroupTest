import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";

export type Platform3DVariant =
  | "medisys"
  | "clinicpro"
  | "nexdrift"
  | "organnest"
  | "biogate";

function PointerRig({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.y * 0.28;
    const targetY = state.pointer.x * 0.42;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      Math.min(1, delta * 3.5)
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      Math.min(1, delta * 3.5)
    );
  });
  return <group ref={groupRef}>{children}</group>;
}

/** 01 MEDISYS: Connected 10-Module Hospital Clinical Core */
function MedisysMesh() {
  const orbitRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const list: { pos: [number, number, number]; color: string }[] = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const radius = i % 2 === 0 ? 1.85 : 1.48;
      const y = Math.sin(angle * 2) * 0.42;
      list.push({
        pos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        color: i % 2 === 0 ? "#38BDF8" : "#2DD4BF",
      });
    }
    return list;
  }, []);

  useFrame((_, delta) => {
    if (orbitRef.current) orbitRef.current.rotation.y += delta * 0.34;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.25;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={orbitRef}>
        {/* Central Unified EMR Core */}
        <mesh>
          <icosahedronGeometry args={[0.68, 2]} />
          <meshPhysicalMaterial
            color="#1D4ED8"
            emissive="#0F766E"
            emissiveIntensity={0.55}
            roughness={0.18}
            metalness={0.35}
            clearcoat={1}
          />
        </mesh>
        <mesh scale={0.92}>
          <icosahedronGeometry args={[0.84, 1]} />
          <meshBasicMaterial color="#60A5FA" wireframe transparent opacity={0.32} />
        </mesh>

        {/* Dual Telemetry Rings */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.018, 16, 84]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[-Math.PI / 2.8, -0.35, 0.2]}>
          <torusGeometry args={[1.92, 0.014, 16, 84]} />
          <meshBasicMaterial color="#2DD4BF" transparent opacity={0.4} />
        </mesh>

        {/* 10 Department Nodes + Spokes */}
        {nodes.map((node, idx) => (
          <group key={idx}>
            <Line
              points={[[0, 0, 0], node.pos]}
              color={node.color}
              lineWidth={1}
              transparent
              opacity={0.32}
            />
            <mesh position={node.pos}>
              <sphereGeometry args={[0.11, 18, 18]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={0.75}
              />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

/** 02 ClinicPro: Multi-Branch Specialty Clinic Lattice */
function ClinicProMesh() {
  const latticeRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const branches = useMemo(
    () => [
      { pos: [1.55, 0.55, 0.3] as [number, number, number], color: "#38BDF8" },
      { pos: [-1.5, 0.45, 0.45] as [number, number, number], color: "#2DD4BF" },
      { pos: [1.1, -0.85, -0.6] as [number, number, number], color: "#4ADE80" },
      { pos: [-1.15, -0.78, -0.5] as [number, number, number], color: "#38BDF8" },
      { pos: [0, 1.35, -0.45] as [number, number, number], color: "#5EEAD4" },
      { pos: [0.1, -1.35, 0.65] as [number, number, number], color: "#60A5FA" },
    ],
    []
  );

  useFrame((state, delta) => {
    if (latticeRef.current) latticeRef.current.rotation.y += delta * 0.3;
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.12;
      pulseRef.current.scale.setScalar(s);
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.38}>
      <group ref={latticeRef}>
        {/* Central Group Hub */}
        <mesh>
          <octahedronGeometry args={[0.64, 0]} />
          <meshPhysicalMaterial
            color="#0F766E"
            emissive="#1D4ED8"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.4}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={pulseRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.02, 16, 72]} />
          <meshBasicMaterial color="#5EEAD4" transparent opacity={0.55} />
        </mesh>

        {/* Connected Branch Satellites */}
        {branches.map((b, i) => (
          <group key={i}>
            <Line
              points={[[0, 0, 0], b.pos]}
              color={b.color}
              lineWidth={1.3}
              transparent
              opacity={0.45}
            />
            {i > 0 && (
              <Line
                points={[branches[i - 1].pos, b.pos]}
                color="#38BDF8"
                lineWidth={0.8}
                transparent
                opacity={0.2}
              />
            )}
            <mesh position={b.pos}>
              <dodecahedronGeometry args={[0.17, 0]} />
              <meshStandardMaterial
                color={b.color}
                emissive={b.color}
                emissiveIntensity={0.65}
                roughness={0.25}
              />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

/** 03 NexDrift: Signed Golden-State Shield & Drift Scanner */
function NexDriftMesh() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const scannerRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.24;
      outerRef.current.rotation.x += delta * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.36;
    }
    if (scannerRef.current) {
      scannerRef.current.rotation.z += delta * 0.55;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.16} floatIntensity={0.3}>
      <group>
        {/* Signed Golden-State Core */}
        <mesh ref={innerRef}>
          <dodecahedronGeometry args={[0.76, 0]} />
          <meshPhysicalMaterial
            color="#0F766E"
            emissive="#0D9488"
            emissiveIntensity={0.62}
            roughness={0.15}
            metalness={0.55}
            clearcoat={1}
          />
        </mesh>

        {/* Outer Baseline Wireframe Envelope */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial color="#60A5FA" wireframe transparent opacity={0.38} />
        </mesh>

        {/* Read-Only Collector Scanner Ring */}
        <group ref={scannerRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <mesh>
            <torusGeometry args={[1.82, 0.022, 16, 90]} />
            <meshBasicMaterial color="#5EEAD4" transparent opacity={0.65} />
          </mesh>
          <mesh position={[1.82, 0, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color="#5EEAD4" />
          </mesh>
          <mesh position={[-1.82, 0, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color="#FBBF24" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/** 04 OrganNest: Farm-to-Home Geodesic Biosphere */
function OrganNestMesh() {
  const globeRef = useRef<THREE.Group>(null);

  const farmNodes = useMemo(() => {
    const pts: { pos: [number, number, number]; home: [number, number, number] }[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const b = a + 0.75;
      pts.push({
        pos: [Math.cos(a) * 1.32, Math.sin(a * 1.5) * 0.45, Math.sin(a) * 1.32],
        home: [Math.cos(b) * 1.32, -Math.sin(b * 1.3) * 0.45, Math.sin(b) * 1.32],
      });
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.28;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.32}>
      <group ref={globeRef}>
        <mesh>
          <sphereGeometry args={[1.26, 24, 24]} />
          <meshPhysicalMaterial
            color="#0B3B3C"
            emissive="#0F766E"
            emissiveIntensity={0.42}
            roughness={0.35}
            metalness={0.2}
            transparent
            opacity={0.86}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.3, 18, 18]} />
          <meshBasicMaterial color="#5EEAD4" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Direct Farm-to-Home Zero-Middleman Arcs */}
        {farmNodes.map((pair, idx) => {
          const mid: [number, number, number] = [
            (pair.pos[0] + pair.home[0]) * 0.72,
            (pair.pos[1] + pair.home[1]) * 0.72 + 0.42,
            (pair.pos[2] + pair.home[2]) * 0.72,
          ];
          return (
            <group key={idx}>
              <Line
                points={[pair.pos, mid, pair.home]}
                color="#5EEAD4"
                lineWidth={1.5}
                transparent
                opacity={0.65}
              />
              <mesh position={pair.pos}>
                <sphereGeometry args={[0.085, 14, 14]} />
                <meshBasicMaterial color="#4ADE80" />
              </mesh>
              <mesh position={pair.home}>
                <sphereGeometry args={[0.075, 14, 14]} />
                <meshBasicMaterial color="#60A5FA" />
              </mesh>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

/** 05 BIOGATE 2035: Multi-Modal Airport Biosecurity Portal */
function BioGateMesh() {
  const portalRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (portalRef.current) {
      portalRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.32;
    }
    if (beamRef.current) {
      beamRef.current.position.z = Math.sin(state.clock.elapsedTime * 1.8) * 1.1;
    }
    void delta;
  });

  const ringZ = [-1.05, -0.35, 0.35, 1.05];
  const ringColors = ["#38BDF8", "#2DD4BF", "#60A5FA", "#5EEAD4"];

  return (
    <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.28}>
      <group ref={portalRef} rotation={[0.18, -0.38, 0]}>
        {ringZ.map((z, idx) => (
          <group key={z} position={[0, 0, z]}>
            <mesh>
              <torusGeometry args={[1.28 - idx * 0.06, 0.03, 18, 80]} />
              <meshStandardMaterial
                color={ringColors[idx]}
                emissive={ringColors[idx]}
                emissiveIntensity={0.7}
              />
            </mesh>
          </group>
        ))}

        {/* Moving Contactless Multi-Modal Scan Plane */}
        <mesh ref={beamRef}>
          <ringGeometry args={[0.32, 1.22, 48]} />
          <meshBasicMaterial
            color="#5EEAD4"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Central Bio-Signal Telemetry Core */}
        <mesh>
          <octahedronGeometry args={[0.38, 1]} />
          <meshPhysicalMaterial
            color="#1D4ED8"
            emissive="#2DD4BF"
            emissiveIntensity={0.8}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function Platform3DCore({
  variant,
}: {
  variant: Platform3DVariant;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} color="#E0F2FE" />
      <pointLight position={[-4, -3, 4]} intensity={1.1} color="#2DD4BF" />
      <PointerRig>
        {variant === "medisys" && <MedisysMesh />}
        {variant === "clinicpro" && <ClinicProMesh />}
        {variant === "nexdrift" && <NexDriftMesh />}
        {variant === "organnest" && <OrganNestMesh />}
        {variant === "biogate" && <BioGateMesh />}
      </PointerRig>
    </Canvas>
  );
}
