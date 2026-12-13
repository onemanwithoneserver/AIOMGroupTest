import { memo, useMemo } from "react";
import { motion } from "motion/react";
import {
  AmbientFloat,
  AmbientPacket,
  VectorCloudHalo,
  VectorDataHex,
  VectorDesignFlower,
  VectorNeuralOrbit,
  VectorShieldReticle,
  VectorSignalRings,
  VectorStageShell,
  VectorWebGrid,
  VectorWindowFrame,
} from "./VectorPrimitives";
import type { ShowcaseServiceItem } from "./services";

const AiSynapseNodes = memo(function AiSynapseNodes({ animate }: { animate: boolean }) {
  const animObj = useMemo(() => (animate ? { scale: [0.9, 1.3, 0.9] } : undefined), [animate]);
  const styleObj = useMemo(
    () => ({ transformBox: "fill-box" as const, transformOrigin: "center" as const }),
    []
  );

  return (
    <>
      {[[260, 211], [264, 232], [300, 211], [296, 232], [280, 224]].map(([bx, by], i) => (
        <motion.circle
          key={i}
          cx={bx}
          cy={by}
          r="3.2"
          fill="#F4D348"
          stroke="#082B5E"
          strokeWidth="1.2"
          animate={animObj}
          transition={{ duration: 1.8, delay: i * 0.22, repeat: Infinity }}
          style={styleObj}
        />
      ))}
    </>
  );
});

const WebTelemetryLine = memo(function WebTelemetryLine({ animate }: { animate: boolean }) {
  const initObj = useMemo(() => (animate ? { pathLength: 0.2 } : false), [animate]);
  const animObj = useMemo(() => ({ pathLength: 1 }), []);
  const transObj = useMemo(
    () => ({ duration: 1.4, repeat: Infinity, repeatType: "reverse" as const, ease: "easeInOut" as const }),
    []
  );

  return (
    <motion.path
      d="M 152 248 C 192 242, 214 208, 256 216 C 296 224, 324 186, 376 190"
      fill="none"
      stroke="#6ED3B1"
      strokeWidth="3"
      strokeLinecap="round"
      initial={initObj}
      animate={animObj}
      transition={transObj}
    />
  );
});

const UiUxPointer = memo(function UiUxPointer({ animate }: { animate: boolean }) {
  const animObj = useMemo(
    () => (animate ? { x: [0, 44, 16, 0], y: [0, -22, 10, 0] } : undefined),
    [animate]
  );
  const transObj = useMemo(
    () => ({ duration: 4.5, repeat: Infinity, ease: "easeInOut" as const }),
    []
  );

  return (
    <motion.g animate={animObj} transition={transObj}>
      <polygon points="292,232 308,242 299,246 295,256" fill="#F4D348" stroke="#082B5E" strokeWidth="1.6" />
      <rect x="305" y="248" width="44" height="16" rx="8" fill="#D63384" />
      <text x="327" y="259" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">UX LEAD</text>
    </motion.g>
  );
});

const SecurityRadarRing = memo(function SecurityRadarRing({ animate }: { animate: boolean }) {
  const styleObj = useMemo(
    () => ({ transformBox: "fill-box" as const, transformOrigin: "center" as const }),
    []
  );
  const animObj = useMemo(() => (animate ? { rotate: 360 } : undefined), [animate]);
  const transObj = useMemo(
    () => ({ duration: 18, repeat: Infinity, ease: "linear" as const }),
    []
  );

  return (
    <motion.circle
      cx="280"
      cy="215"
      r="128"
      fill="none"
      stroke="#B91C1C"
      strokeOpacity="0.35"
      strokeWidth="2.4"
      strokeDasharray="48 20 12 20"
      style={styleObj}
      initial={{ rotate: 0 }}
      animate={animObj}
      transition={transObj}
    />
  );
});

export interface SceneStageProps {
  service: ShowcaseServiceItem;
  capIdx: number;
  onSelectCap?: (idx: number) => void;
  animate: boolean;
}

/**
 * 02. AI Solutions — Isometric AI Microchip Die + Vector Neural Brain Cortex
 */
export function AiStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive AI Solutions vector illustration showing AI processor chip, neural brain, RAG, forecasting, vision, and MLOps"
      badgeLogo="pytorch"
    >
      {/* Background Rotating Neural Orbits & Circuit Traces */}
      <VectorNeuralOrbit cx={148} cy={130} radius={44} stroke="#93B7DB" fill="none" rotateDir={1} duration={30} animate={animate} />
      <VectorNeuralOrbit cx={412} cy={292} radius={38} stroke="#93B7DB" fill="#D6E6F7" rotateDir={-1} duration={24} animate={animate} />

      {/* Symmetric Circuit Traces From All 4 Sides of NVIDIA GPU Chip */}
      <g fill="none" stroke="#0B2A53" strokeWidth="1.6" className="dark:stroke-slate-400">
        <path d="M 196 176 L 146 144 L 106 144" />
        <circle cx="103" cy="144" r="2.8" fill="#FFFFFF" />
        <path d="M 196 272 L 154 298 L 112 298" />
        <circle cx="109" cy="298" r="2.8" fill="#FFFFFF" />
        <path d="M 364 176 L 414 144 L 448 144" />
        <circle cx="451" cy="144" r="2.8" fill="#FFFFFF" />
        <path d="M 364 272 L 406 298 L 440 298" />
        <circle cx="443" cy="298" r="2.8" fill="#FFFFFF" />
      </g>

      <g aria-hidden="true">
        <AmbientPacket animate={animate} r={3.4} fill="#D63384" cx={[196, 146, 104]} cy={[176, 144, 144]} duration={2} />
        <AmbientPacket animate={animate} r={3.4} fill="#6ED3B1" cx={[196, 154, 110]} cy={[272, 298, 298]} duration={2.2} delay={0.4} />
        <AmbientPacket animate={animate} r={3.4} fill="#38BDF8" cx={[364, 414, 449]} cy={[176, 144, 144]} duration={2.1} delay={0.7} />
        <AmbientPacket animate={animate} r={3.4} fill="#F4D348" cx={[364, 406, 441]} cy={[272, 298, 298]} duration={2.3} delay={1} />
      </g>

      {/* Centerpiece: NVIDIA-Style Square GPU Tensor Package (PCB + Metallic IHS + Tensor Core Die) */}
      <g filter="url(#svcVectorShadow)">
        {/* 4-Sided Gold BGA/Edge Contact Pins */}
        {[-48, -28, -10, 10, 28, 48].map((offset) => (
          <g key={offset} stroke="#F4D348" strokeWidth="3.2" strokeLinecap="round">
            <line x1={280 + offset} y1="131" x2={280 + offset} y2="142" />
            <line x1={280 + offset} y1="306" x2={280 + offset} y2="317" />
            <line x1="187" y1={224 + offset} x2="198" y2={224 + offset} />
            <line x1="362" y1={224 + offset} x2="373" y2={224 + offset} />
          </g>
        ))}

        {/* Dark Green-Navy GPU PCB Substrate */}
        <rect x="196" y="140" width="168" height="168" rx="10" fill="#082B5E" stroke="#6ED3B1" strokeWidth="2" />

        {/* Corner Pin-1 Alignment Triangle */}
        <polygon points="204,158 204,148 214,148" fill="#F4D348" />

        {/* Chamfered Metallic IHS Heat-Spreader Ring (Octagonal NVIDIA GPU Shape) */}
        <polygon
          points="224,154 336,154 350,168 350,280 336,294 224,294 210,280 210,168"
          fill="#1262D6"
          stroke="#DCEBFA"
          strokeWidth="2"
        />

        {/* Central Silicon GPU Tensor Core Die */}
        <rect x="228" y="172" width="104" height="104" rx="6" fill="#061D42" stroke="#76B900" strokeWidth="2.2" />

        {/* Subtle 4x4 Tensor Core Matrix Grid Inside Silicon Die */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={236 + col * 23}
              y={180 + row * 23}
              width="19"
              height="19"
              rx="2"
              fill="#0B2A53"
              stroke="#1262D6"
              strokeWidth="0.9"
            />
          ))
        )}
      </g>

      {/* Crisp Symmetrical Neural Brain Core Centered Inside GPU Silicon Die */}
      <AmbientFloat animate={animate} amplitude={-2.5} duration={3.4}>
        <path
          d="M 278 256 C 254 256, 240 242, 240 222 C 240 208, 250 196, 263 194 C 269 186, 277 186, 280 194 C 283 186, 291 186, 297 194 C 310 196, 320 208, 320 222 C 320 242, 306 256, 282 256 Z"
          fill="#38BDF8"
          fillOpacity="0.92"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Clean Symmetrical Hemisphere Split & Cortex Arcs */}
        <path
          d="M 280 195 L 280 255 M 258 210 C 266 208, 268 218, 259 224 C 251 229, 253 241, 267 241 M 302 210 C 294 208, 292 218, 301 224 C 309 229, 307 241, 293 241"
          fill="none"
          stroke="#082B5E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <AiSynapseNodes animate={animate} />
      </AmbientFloat>

      {/* 01 Top-Left Pink RAG Knowledge Cards */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(0)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 0 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="46" y="72" width="96" height="66" rx="8" fill="#D63384" stroke={capIdx === 0 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <rect x="58" y="84" width="42" height="28" rx="3" fill="#FFFFFF" />
        <rect x="63" y="90" width="30" height="3.5" rx="1.5" fill="#1262D6" />
        <rect x="63" y="97" width="22" height="3.5" rx="1.5" fill="#93B7DB" />
        <rect x="63" y="104" width="26" height="3.5" rx="1.5" fill="#1262D6" />
        <rect x="106" y="88" width="26" height="20" rx="4" fill="#F4D348" />
        <text x="119" y="101" textAnchor="middle" fontSize="8" fontWeight="700" fill="#082B5E" fontFamily="monospace">RAG</text>
        <text x="94" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">99.1% CITED</text>
      </motion.g>

      {/* 02 Bottom-Left Mint Predictive Forecast Graph Card */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(1)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 1 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="52" y="274" width="104" height="58" rx="6" fill="#1262D6" />
        <rect x="46" y="268" width="104" height="58" rx="6" fill="#6ED3B1" stroke={capIdx === 1 ? "#082B5E" : "#FFFFFF"} strokeWidth={2} />
        <polyline points="60,308 78,298 94,303 114,284 136,278" fill="none" stroke="#082B5E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="136" cy="278" r="4" fill="#D63384" />
        <text x="98" y="319" textAnchor="middle" fontSize="8" fontWeight="700" fill="#082B5E" fontFamily="monospace">FORECAST +18%</text>
      </motion.g>

      {/* 03 Top-Right Floating White Vision Optical Medallion */}
      <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#svcVectorShadow)">
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(2)}
          animate={{ scale: capIdx === 2 ? 1.07 : 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle cx="476" cy="110" r="42" fill="#FFFFFF" stroke={capIdx === 2 ? "#7C3AED" : "#E2E8F0"} strokeWidth={capIdx === 2 ? 2.8 : 1.2} />
          <path d="M 446 110 Q 476 84 506 110 Q 476 136 446 110 Z" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.8" />
          <circle cx="476" cy="110" r="9.5" fill="#F4D348" stroke="#082B5E" strokeWidth="1.6" />
          <circle cx="476" cy="110" r="3.5" fill="#082B5E" />
        </motion.g>
      </AmbientFloat>

      {/* 04 Bottom-Right Yellow MLOps Evaluation Ring Circle */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(3)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 3 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <circle cx="468" cy="300" r="40" fill="#F4D348" stroke={capIdx === 3 ? "#082B5E" : "#1262D6"} strokeWidth={capIdx === 3 ? 3 : 2} />
        <circle cx="468" cy="296" r="21" fill="none" stroke="#082B5E" strokeWidth="3.2" strokeDasharray="100 32" strokeLinecap="round" />
        <text x="468" y="300" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">&lt;120ms</text>
        <text x="468" y="324" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">MLOPS</text>
      </motion.g>
    </VectorStageShell>
  );
}

/**
 * 03. Cloud Services — Luminous Floating Cloud Core + Multi-Region Server Racks & K8s Pods
 */
export function CloudStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  const logos: ("azure" | "kubernetes" | "aws" | "gcp")[] = ["azure", "kubernetes", "aws", "gcp"];

  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive Cloud Services vector illustration showing cloud dome, sovereign server racks, Kubernetes pods, and replication pipelines"
      badgeLogo={logos[capIdx] ?? "kubernetes"}
    >
      {/* Background Orbital Cloud Region Halos (Symmetrical around cx=280) */}
      <VectorCloudHalo cx={142} cy={136} radius={46} stroke="#93B7DB" fill="none" rotateDir={1} duration={32} animate={animate} />
      <VectorCloudHalo cx={418} cy={136} radius={42} stroke="#93B7DB" fill="#D6E6F7" rotateDir={-1} duration={24} animate={animate} />

      {/* Dashed Cloud Links From Flat Cloud Base (y=184) to Symmetrical Clusters (y=244) */}
      <g fill="none" stroke="#0B2A53" strokeWidth="1.8" strokeDasharray="5 4" className="dark:stroke-slate-400">
        <path d="M 218 184 L 218 214 L 138 214 L 138 244" />
        <path d="M 280 184 L 280 244" />
        <path d="M 342 184 L 342 214 L 422 214 L 422 244" />
      </g>

      <g aria-hidden="true">
        <AmbientPacket animate={animate} r={3.6} fill="#38BDF8" cx={[218, 218, 138, 138]} cy={[184, 214, 214, 244]} opacity={[0.2, 1, 1, 0.2]} duration={2} />
        <AmbientPacket animate={animate} r={3.6} fill="#F4D348" cx={[280, 280]} cy={[184, 244]} opacity={[0.2, 1, 0.2]} duration={1.5} delay={0.3} />
        <AmbientPacket animate={animate} r={3.6} fill="#6ED3B1" cx={[342, 342, 422, 422]} cy={[184, 214, 214, 244]} opacity={[0.2, 1, 1, 0.2]} duration={2} delay={0.6} />
      </g>

      {/* Centerpiece: Symmetrical Luminous Multi-Cloud Dome Centered at x=280 */}
      <AmbientFloat animate={animate} amplitude={-4} duration={4} filter="url(#svcVectorShadow)">
        <path
          d="M 188 184 C 156 184, 148 150, 168 128 C 170 104, 194 92, 216 100 C 232 60, 298 56, 328 94 C 358 90, 386 108, 386 132 C 406 146, 398 184, 372 184 Z"
          fill="#1262D6"
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <text x="278" y="136" textAnchor="middle" fontSize="18" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">
          MULTI-CLOUD
        </text>
        <text x="278" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DCEBFA" fontFamily="monospace">
          AZURE · AWS · GCP
        </text>
      </AmbientFloat>

      {/* 01 Left Sovereign Server Rack Tower */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(0)}
        whileHover={{ scale: 1.05 }}
        animate={{ scale: capIdx === 0 ? 1.06 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="82" y="244" width="112" height="120" rx="8" fill="#082B5E" stroke={capIdx === 0 ? "#F4D348" : "#38BDF8"} strokeWidth={capIdx === 0 ? 3 : 1.5} />
        {[258, 288, 318].map((ry) => (
          <g key={ry}>
            <rect x="94" y={ry} width="88" height="22" rx="4" fill="#1262D6" />
            <circle cx="105" cy={ry + 11} r="3.2" fill="#6ED3B1" />
            <rect x="114" y={ry + 9} width="54" height="4" rx="2" fill="#DCEBFA" />
          </g>
        ))}
        <text x="138" y="354" textAnchor="middle" fontSize="8" fontWeight="700" fill="#F4D348" fontFamily="monospace">SOVEREIGN</text>
      </motion.g>

      {/* 02 Center Kubernetes Container Cluster Tower */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(1)}
        whileHover={{ scale: 1.05 }}
        animate={{ scale: capIdx === 1 ? 1.06 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="224" y="244" width="112" height="120" rx="8" fill="#1262D6" stroke={capIdx === 1 ? "#F4D348" : "#FFFFFF"} strokeWidth={capIdx === 1 ? 3 : 2} />
        {/* 4 Container Pod Cubes */}
        {[
          [238, 256, "#F4D348"],
          [284, 256, "#6ED3B1"],
          [238, 296, "#D63384"],
          [284, 296, "#38BDF8"],
        ].map(([px, py, fill], i) => (
          <g key={i}>
            <rect x={px as number} y={py as number} width="38" height="31" rx="4" fill={fill as string} stroke="#082B5E" strokeWidth="1.5" />
            <text x={(px as number) + 19} y={(py as number) + 19} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">POD</text>
          </g>
        ))}
        <text x="280" y="354" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">K8S MESH</text>
      </motion.g>

      {/* 03 Right Database Replication Cylinder Rack */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(2)}
        whileHover={{ scale: 1.05 }}
        animate={{ scale: capIdx === 2 ? 1.06 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="366" y="244" width="112" height="120" rx="8" fill="#6ED3B1" stroke={capIdx === 2 ? "#082B5E" : "#FFFFFF"} strokeWidth={capIdx === 2 ? 3 : 1.5} />
        <ellipse cx="422" cy="272" rx="28" ry="9" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.8" />
        <path d="M394 272 v22 c0 5 12.5 9 28 9 s28 -4 28 -9 v-22" fill="#1262D6" stroke="#082B5E" strokeWidth="1.8" />
        <path d="M394 294 v22 c0 5 12.5 9 28 9 s28 -4 28 -9 v-22" fill="#082B5E" stroke="#082B5E" strokeWidth="1.8" />
        <text x="422" y="354" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">0s CUTOVER</text>
      </motion.g>

      {/* 04 Top-Right Floating White FinOps & 24/7 SRE Medallion */}
      <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#svcVectorShadow)">
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(3)}
          animate={{ scale: capIdx === 3 ? 1.07 : 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle cx="484" cy="96" r="38" fill="#FFFFFF" stroke={capIdx === 3 ? "#0284C7" : "#E2E8F0"} strokeWidth={capIdx === 3 ? 2.8 : 1} />
          <rect x="462" y="96" width="10" height="16" rx="2" fill="#8B77C8" />
          <rect x="478" y="84" width="10" height="28" rx="2" fill="#1262D6" />
          <rect x="494" y="74" width="10" height="38" rx="2" fill="#6ED3B1" />
          <text x="484" y="69" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">24/7 SRE</text>
        </motion.g>
      </AmbientFloat>

      {/* Top-Left Floating White Global CDN Edge Medallion (Symmetrical with 484 right medallion) */}
      <AmbientFloat animate={animate} amplitude={5} duration={4.2} filter="url(#svcVectorShadow)">
        <g className="cursor-pointer" onClick={() => onSelectCap?.(0)}>
          <circle cx="76" cy="96" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="76" cy="96" r="18" fill="#F4D348" stroke="#082B5E" strokeWidth="1.6" />
          <ellipse cx="76" cy="96" rx="8" ry="18" fill="none" stroke="#082B5E" strokeWidth="1.4" />
          <line x1="58" y1="96" x2="94" y2="96" stroke="#082B5E" strokeWidth="1.4" />
        </g>
      </AmbientFloat>
    </VectorStageShell>
  );
}

/**
 * 04. Mobile App Development — PURE MOBILE ONLY (Primary + Companion Smartphone + Smartwatch Wearable)
 */
export function MobileStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  const logos: ("react" | "flutter" | "swift" | "typescript")[] = ["react", "flutter", "swift", "typescript"];

  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive Mobile App Development vector illustration showing dual iOS and Android smartphones, offline sync, and BLE smartwatch"
      badgeLogo={logos[capIdx] ?? "react"}
    >
      {/* Background Cellular & Telemetry Signal Rings */}
      <VectorSignalRings cx={160} cy={146} radius={50} stroke="#93B7DB" fill="none" rotateDir={1} duration={30} animate={animate} />
      <VectorSignalRings cx={402} cy={276} radius={44} stroke="#93B7DB" fill="#D6E6F7" rotateDir={-1} duration={24} animate={animate} />

      {/* Mobile Signal Trace Lines */}
      <g fill="none" stroke="#0B2A53" strokeWidth="1.6" className="dark:stroke-slate-400">
        <path d="M 102 152 L 102 110 L 188 110" />
        <circle cx="191" cy="110" r="2.8" fill="#FFFFFF" />
        <path d="M 358 176 L 444 176 L 444 134" />
        <circle cx="444" cy="131" r="2.8" fill="#FFFFFF" />
        <path d="M 176 346 L 106 346 L 106 306" />
        <circle cx="106" cy="303" r="2.8" fill="#FFFFFF" />
      </g>

      <g aria-hidden="true">
        <AmbientPacket animate={animate} r={3.2} fill="#EC4899" cx={[102, 102, 188]} cy={[152, 110, 110]} duration={2.2} />
        <AmbientPacket animate={animate} r={3.2} fill="#6ED3B1" cx={[358, 444, 444]} cy={[176, 176, 132]} duration={2.4} delay={0.5} />
      </g>

      {/* Secondary Companion Smartphone Leaning Behind on Right (Android / iOS Cross-Platform) */}
      <g transform="translate(262, 110) rotate(8)" filter="url(#svcVectorShadow)">
        <rect x="0" y="0" width="128" height="242" rx="14" fill="#1262D6" stroke="#082B5E" strokeWidth="2" />
        <rect x="8" y="16" width="112" height="206" rx="8" fill="#EFF6FF" />
        <rect x="44" y="6" width="40" height="4" rx="2" fill="#93C5FD" />
        {/* App Feed Cards Inside Companion Phone */}
        <rect x="18" y="32" width="92" height="44" rx="6" fill="#38BDF8" />
        <rect x="18" y="88" width="92" height="26" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="18" y="122" width="92" height="26" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="18" y="160" width="92" height="36" rx="6" fill="#D63384" />
        <text x="64" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">iOS · ANDROID</text>
      </g>

      {/* Primary Flagship Dark-Navy Smartphone Center-Left */}
      <g filter="url(#svcVectorShadow)">
        <rect x="156" y="72" width="166" height="296" rx="16" fill="#082B5E" stroke="#38BDF8" strokeWidth="1.8" />
        <rect x="166" y="92" width="146" height="248" rx="8" fill="#FFFFFF" />
        {/* Speaker Notch & Home Ring */}
        <rect x="218" y="80" width="42" height="5" rx="2.5" fill="#60A5FA" />
        <circle cx="239" cy="353" r="6" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />

        {/* Screen Header */}
        <rect x="176" y="102" width="126" height="26" rx="6" fill="#1262D6" />
        <text x="239" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
          60FPS NATIVE APP
        </text>

        {/* 01 Screen Grid Module: Pink </> Native Bridge */}
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(0)}
          whileHover={{ scale: 1.05 }}
          animate={{ scale: capIdx === 0 ? 1.05 : 1 }}
          style={{ originX: "205px", originY: "168px" }}
        >
          <rect x="176" y="138" width="58" height="60" rx="8" fill="#D63384" stroke={capIdx === 0 ? "#082B5E" : "none"} strokeWidth={2.5} />
          <text x="205" y="170" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">&lt;/&gt;</text>
          <text x="205" y="188" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FCE7F3" fontFamily="monospace">NATIVE</text>
        </motion.g>

        {/* 02 Screen Grid Module: Yellow Offline Sync Cache */}
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(1)}
          whileHover={{ scale: 1.05 }}
          animate={{ scale: capIdx === 1 ? 1.05 : 1 }}
          style={{ originX: "273px", originY: "168px" }}
        >
          <rect x="244" y="138" width="58" height="60" rx="8" fill="#F4D348" stroke={capIdx === 1 ? "#082B5E" : "none"} strokeWidth={2.5} />
          <path d="M 263 164 a 11 11 0 0 1 20 -3 M 283 172 a 11 11 0 0 1 -20 3" fill="none" stroke="#082B5E" strokeWidth="2.4" strokeLinecap="round" />
          <text x="273" y="190" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">OFFLINE</text>
        </motion.g>

        {/* 03 Screen Grid Module: Mint BLE / Sensor Waveform */}
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(2)}
          whileHover={{ scale: 1.05 }}
          animate={{ scale: capIdx === 2 ? 1.05 : 1 }}
          style={{ originX: "239px", originY: "234px" }}
        >
          <rect x="176" y="208" width="126" height="54" rx="8" fill="#6ED3B1" stroke={capIdx === 2 ? "#082B5E" : "none"} strokeWidth={2.5} />
          <polyline points="190,236 212,236 220,222 228,248 236,230 244,236 288,236" fill="none" stroke="#082B5E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="239" y="254" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">BLE · WEARABLE SYNC</text>
        </motion.g>

        {/* 04 Screen Bottom Row: Biometric & Store Release */}
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(3)}
          whileHover={{ scale: 1.04 }}
          animate={{ scale: capIdx === 3 ? 1.04 : 1 }}
          style={{ originX: "239px", originY: "300px" }}
        >
          <rect x="176" y="272" width="126" height="56" rx="8" fill="#8B77C8" stroke={capIdx === 3 ? "#082B5E" : "none"} strokeWidth={2.5} />
          <circle cx="204" cy="300" r="14" fill="#FFFFFF" />
          <polyline points="197,300 202,305 212,294" fill="none" stroke="#082B5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="228" y="290" width="60" height="6" rx="2" fill="#FFFFFF" />
          <rect x="228" y="302" width="44" height="5" rx="2" fill="#E9D5FF" />
        </motion.g>
      </g>

      {/* Top-Right Connected Smartwatch Wearable Medallion */}
      <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#svcVectorShadow)">
        <g className="cursor-pointer" onClick={() => onSelectCap?.(2)}>
          <circle cx="468" cy="108" r="38" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <rect x="458" y="80" width="20" height="56" rx="4" fill="#082B5E" />
          <rect x="451" y="91" width="34" height="34" rx="6" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.8" />
          <polyline points="457,108 463,108 466,100 470,115 473,108 479,108" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      </AmbientFloat>

      {/* Bottom-Left Biometric Shield Medallion */}
      <AmbientFloat animate={animate} amplitude={5} duration={4.2} filter="url(#svcVectorShadow)">
        <g className="cursor-pointer" onClick={() => onSelectCap?.(3)}>
          <circle cx="82" cy="276" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="82" cy="276" r="20" fill="#F4D348" stroke="#082B5E" strokeWidth="1.8" />
          <path d="M 74 282 a 10 10 0 0 1 16 0 M 76 276 a 6 6 0 0 1 12 0 M 82 274 v 6" fill="none" stroke="#082B5E" strokeWidth="2" strokeLinecap="round" />
        </g>
      </AmbientFloat>
    </VectorStageShell>
  );
}

/**
 * 05. Web Development — Multi-Tenant SaaS Browser + Real-Time WebSocket & Payment Architecture
 */
export function WebStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive Web Development vector diagram showing enterprise portals, WebSocket dashboards, WCAG performance, and payment integrations"
      badgeLogo="nextjs"
    >
      {/* Background Wireframe Web Globes */}
      <VectorWebGrid cx={225} cy={112} radius={58} stroke="#93B7DB" fill="none" rotateDir={1} duration={34} animate={animate} />
      <VectorWebGrid cx={112} cy={292} radius={52} stroke="#93B7DB" fill="none" rotateDir={-1} duration={28} animate={animate} />
      <VectorWebGrid cx={455} cy={182} radius={32} stroke="#93B7DB" fill="#D6E6F7" rotateDir={1} duration={22} animate={animate} />

      <g fill="none" stroke="#0B2A53" strokeWidth="1.6" className="dark:stroke-slate-400">
        <path d="M 94 146 L 94 108 L 146 108" />
        <circle cx="149" cy="108" r="2.8" fill="#FFFFFF" />
        <path d="M 298 94 L 410 94 L 410 144" />
        <circle cx="410" cy="147" r="2.8" fill="#FFFFFF" />
        <path d="M 206 324 L 326 324 L 342 340 L 416 340" />
        <circle cx="203" cy="324" r="2.8" fill="#FFFFFF" />
        <circle cx="419" cy="340" r="2.8" fill="#FFFFFF" />
      </g>

      <VectorWindowFrame />

      <path d="M 152 248 C 192 242, 214 208, 256 216 C 296 224, 324 186, 376 190 L 376 266 L 152 266 Z" fill="rgba(220,235,250,0.22)" />
      <WebTelemetryLine animate={animate} />

      {/* 01 SSO / RBAC Portal Card */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(0)}
        whileHover={{ scale: 1.07 }}
        animate={{ scale: capIdx === 0 ? 1.08 : 1 }}
        style={{ originX: "152px", originY: "288px" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="108" y="232" width="88" height="114" rx="8" fill="#082B5E" stroke={capIdx === 0 ? "#F4D348" : "none"} strokeWidth={2.5} />
        <circle cx="152" cy="264" r="14" fill="#D63384" />
        <circle cx="152" cy="260" r="4.5" fill="#FFFFFF" />
        <path d="M142 274 c0 -6 20 -6 20 0" fill="#FFFFFF" />
        <rect x="124" y="290" width="56" height="6" rx="2" fill="#38BDF8" />
        <rect x="124" y="302" width="44" height="6" rx="2" fill="#DCEBFA" />
        <rect x="124" y="316" width="56" height="16" rx="4" fill="#6ED3B1" />
        <text x="152" y="327" textAnchor="middle" fontSize="8" fontWeight="700" fill="#082B5E" fontFamily="monospace">SSO · RBAC</text>
      </motion.g>

      {/* 02 Mint WebSocket Stream */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(1)}
        whileHover={{ scale: 1.05 }}
        animate={{ scale: capIdx === 1 ? 1.06 : 1 }}
        style={{ originX: "454px", originY: "242px" }}
      >
        <rect x="406" y="224" width="106" height="44" rx="4" fill="#1262D6" />
        <rect x="400" y="218" width="106" height="44" rx="4" fill="#6ED3B1" stroke={capIdx === 1 ? "#0F172A" : "none"} strokeWidth={2} />
        <text x="453" y="236" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">WS STREAM</text>
        <polyline points="418,252 436,246 452,250 470,242 488,244" fill="none" stroke="#082B5E" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* 03 Yellow WCAG & Performance Circle */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(2)}
        whileHover={{ scale: 1.07 }}
        animate={{ scale: capIdx === 2 ? 1.08 : 1 }}
        style={{ originX: "354px", originY: "138px" }}
        filter="url(#svcVectorShadow)"
      >
        <circle cx="354" cy="138" r="38" fill="#F4D348" stroke={capIdx === 2 ? "#082B5E" : "#1262D6"} strokeWidth={capIdx === 2 ? 3 : 2} />
        <circle cx="354" cy="136" r="22" fill="none" stroke="#082B5E" strokeWidth="3.5" strokeDasharray="110 28" strokeLinecap="round" />
        <text x="354" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#082B5E" fontFamily="monospace">&lt;1.2s</text>
      </motion.g>

      {/* 04 Purple Payment Gateway Card */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(3)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 3 ? 1.08 : 1 }}
        style={{ originX: "375px", originY: "305px" }}
      >
        <rect x="338" y="285" width="74" height="40" rx="4" fill="#8B77C8" stroke={capIdx === 3 ? "#FFFFFF" : "none"} strokeWidth={2.5} />
        <rect x="348" y="294" width="54" height="22" rx="3" fill="#FFFFFF" stroke="#082B5E" strokeWidth="1.5" />
        <line x1="348" y1="301" x2="402" y2="301" stroke="#082B5E" strokeWidth="3" />
        <rect x="382" y="308" width="12" height="4" rx="1" fill="#F4D348" />
      </motion.g>

      <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#svcVectorShadow)">
        <g className="cursor-pointer" onClick={() => onSelectCap?.(2)}>
          <circle cx="488" cy="78" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <rect x="467" y="60" width="42" height="34" rx="4" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.6" />
          <rect x="467" y="60" width="42" height="9" fill="#082B5E" />
          <text x="488" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#082B5E" fontFamily="monospace">WWW</text>
        </g>
      </AmbientFloat>

      <AmbientFloat animate={animate} amplitude={5} duration={4.2} filter="url(#svcVectorShadow)">
        <g className="cursor-pointer" onClick={() => onSelectCap?.(2)}>
          <circle cx="58" cy="368" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="58" cy="368" r="18" fill="#6ED3B1" stroke="#082B5E" strokeWidth="1.6" />
          <text x="58" y="372" textAnchor="middle" fontSize="10" fontWeight="700" fill="#082B5E" fontFamily="monospace">AA</text>
        </g>
      </AmbientFloat>
    </VectorStageShell>
  );
}

/**
 * 06. UI/UX Design — Vector Artboard Easel, Bezier Curve Handles, Swatch Wheel & UX Pointer
 */
export function UiUxStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive UI UX Design vector illustration showing Figma artboard canvas, Bezier curves, color token swatches, and prototype flow"
      badgeLogo="figma"
    >
      {/* Background Design Geometry Rosettes */}
      <VectorDesignFlower cx={146} cy={140} radius={46} stroke="#93B7DB" fill="none" rotateDir={1} duration={30} animate={animate} />
      <VectorDesignFlower cx={434} cy={274} radius={38} stroke="#93B7DB" fill="#D6E6F7" rotateDir={-1} duration={24} animate={animate} />

      {/* Centerpiece: Layered Crisp White Figma Canvas Frame with Rulers & Crop Marks */}
      <g filter="url(#svcVectorShadow)">
        <rect x="134" y="102" width="292" height="218" rx="8" fill="#FFFFFF" stroke="#1262D6" strokeWidth="2.4" />
        {/* Top Ruler Edge */}
        <rect x="134" y="102" width="292" height="18" rx="4" fill="#EFF6FF" />
        {[154, 184, 214, 244, 274, 304, 334, 364, 394].map((tx) => (
          <line key={tx} x1={tx} y1="112" x2={tx} y2="120" stroke="#93B7DB" strokeWidth="1.4" />
        ))}
        {/* Selection Handles */}
        <rect x="130" y="98" width="8" height="8" fill="#D63384" />
        <rect x="422" y="98" width="8" height="8" fill="#D63384" />
        <rect x="130" y="316" width="8" height="8" fill="#D63384" />
        <rect x="422" y="316" width="8" height="8" fill="#D63384" />
      </g>

      {/* Large Typography Grid Card Inside Artboard */}
      <rect x="156" y="140" width="132" height="96" rx="6" fill="#082B5E" />
      <text x="200" y="202" textAnchor="middle" fontSize="42" fontWeight="700" fill="#F4D348" fontFamily="sans-serif">Aa</text>
      <rect x="236" y="164" width="38" height="6" rx="2" fill="#D63384" />
      <rect x="236" y="176" width="32" height="5" rx="2" fill="#38BDF8" />
      <rect x="236" y="190" width="38" height="16" rx="8" fill="#6ED3B1" />

      {/* Active Vector Bezier Path with Control Handles Inside Right Half of Artboard */}
      <path d="M 308 242 C 324 160, 384 226, 404 148" fill="none" stroke="#1262D6" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="308" y1="242" x2="324" y2="160" stroke="#D63384" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="404" y1="148" x2="384" y2="226" stroke="#D63384" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="308" cy="242" r="4.5" fill="#FFFFFF" stroke="#1262D6" strokeWidth="2" />
      <circle cx="404" cy="148" r="4.5" fill="#FFFFFF" stroke="#1262D6" strokeWidth="2" />
      <circle cx="324" cy="160" r="3.5" fill="#D63384" />
      <circle cx="384" cy="226" r="3.5" fill="#D63384" />

      {/* Animated Floating UX Pointer Gliding Over Artboard */}
      <UiUxPointer animate={animate} />

      {/* 01 Bottom-Left Pink User Journey Flow Block */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(0)}
        whileHover={{ scale: 1.07 }}
        animate={{ scale: capIdx === 0 ? 1.08 : 1 }}
        style={{ originX: "110px", originY: "320px" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="64" y="276" width="92" height="72" rx="8" fill="#D63384" stroke={capIdx === 0 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <rect x="76" y="290" width="24" height="16" rx="3" fill="#FFFFFF" />
        <rect x="118" y="290" width="24" height="16" rx="3" fill="#F4D348" />
        <line x1="100" y1="298" x2="118" y2="298" stroke="#FFFFFF" strokeWidth="2" />
        <text x="110" y="334" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">UX AUDIT</text>
      </motion.g>

      {/* 02 Right Mint Clickable Prototype Wireframes */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(1)}
        whileHover={{ scale: 1.05 }}
        animate={{ scale: capIdx === 1 ? 1.06 : 1 }}
        style={{ originX: "454px", originY: "226px" }}
      >
        <rect x="408" y="204" width="102" height="48" rx="6" fill="#6ED3B1" stroke={capIdx === 1 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.4} />
        <rect x="422" y="214" width="28" height="28" rx="4" fill="#FFFFFF" stroke="#082B5E" strokeWidth="1.5" />
        <rect x="466" y="214" width="28" height="28" rx="4" fill="#F4D348" stroke="#082B5E" strokeWidth="1.5" />
        <path d="M 450 228 L 466 228" stroke="#082B5E" strokeWidth="2.2" strokeDasharray="3 2" />
      </motion.g>

      {/* 03 Overlapping Yellow Swatch Token Palette Circle */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(2)}
        whileHover={{ scale: 1.07 }}
        animate={{ scale: capIdx === 2 ? 1.08 : 1 }}
        style={{ originX: "398px", originY: "102px" }}
        filter="url(#svcVectorShadow)"
      >
        <circle cx="398" cy="102" r="38" fill="#F4D348" stroke={capIdx === 2 ? "#082B5E" : "#1262D6"} strokeWidth={capIdx === 2 ? 3 : 2} />
        <circle cx="386" cy="92" r="8" fill="#D63384" stroke="#082B5E" strokeWidth="1.5" />
        <circle cx="410" cy="92" r="8" fill="#1262D6" stroke="#082B5E" strokeWidth="1.5" />
        <circle cx="386" cy="114" r="8" fill="#6ED3B1" stroke="#082B5E" strokeWidth="1.5" />
        <circle cx="410" cy="114" r="8" fill="#FFFFFF" stroke="#082B5E" strokeWidth="1.5" />
      </motion.g>

      {/* 04 Bottom-Right Purple Handoff Specs Pill */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(3)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 3 ? 1.08 : 1 }}
        style={{ originX: "320px", originY: "338px" }}
      >
        <rect x="274" y="318" width="96" height="40" rx="6" fill="#8B77C8" stroke={capIdx === 3 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <text x="322" y="342" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">DEV SPECS</text>
      </motion.g>

      {/* Top-Left White Vector Pen Nib Medallion */}
      <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#svcVectorShadow)">
        <g className="cursor-pointer" onClick={() => onSelectCap?.(2)}>
          <circle cx="84" cy="96" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <polygon points="84,72 100,96 90,112 78,112 68,96" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.6" />
          <circle cx="84" cy="96" r="3.5" fill="#082B5E" />
          <line x1="84" y1="72" x2="84" y2="93" stroke="#082B5E" strokeWidth="1.6" />
        </g>
      </AmbientFloat>
    </VectorStageShell>
  );
}

/**
 * 07. Cybersecurity — PURE SECURITY (Armored Shield Vault, Padlock & Sweeping Perimeter Radar)
 */
export function SecurityStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive Cybersecurity vector illustration showing armored shield vault, zero-trust encryption, OWASP scanning, and ISO compliance"
      badgeLogo="kubernetes"
    >
      {/* Armored Defense Vault Reticles (Symmetrical around cx=280) */}
      <VectorShieldReticle cx={142} cy={146} radius={46} stroke="#93B7DB" fill="none" rotateDir={1} duration={32} animate={animate} />
      <VectorShieldReticle cx={418} cy={286} radius={46} stroke="#93B7DB" fill="#D6E6F7" rotateDir={-1} duration={24} animate={animate} />

      {/* Symmetrical Encrypted Perimeter Trace Paths (All 4 corners mirrored around cx=280, cy=218) */}
      <g fill="none" stroke="#0B2A53" strokeWidth="1.8" className="dark:stroke-slate-400">
        <path d="M 186 154 L 154 108 L 136 108" />
        <path d="M 374 154 L 406 108 L 424 108" />
        <path d="M 196 286 L 154 332 L 125 332" />
        <path d="M 364 286 L 406 332 L 424 332" />
      </g>

      <g aria-hidden="true">
        <AmbientPacket animate={animate} r={3.4} fill="#D63384" cx={[186, 154, 136]} cy={[154, 108, 108]} duration={2.1} />
        <AmbientPacket animate={animate} r={3.4} fill="#6ED3B1" cx={[374, 406, 424]} cy={[154, 108, 108]} duration={2.2} delay={0.4} />
        <AmbientPacket animate={animate} r={3.4} fill="#F4D348" cx={[196, 154, 125]} cy={[286, 332, 332]} duration={2.3} delay={0.8} />
        <AmbientPacket animate={animate} r={3.4} fill="#8B77C8" cx={[364, 406, 424]} cy={[286, 332, 332]} duration={2.3} delay={1.1} />
      </g>

      {/* Rotating Outer Perimeter Radar Ring Around Vault Shield */}
      <SecurityRadarRing animate={animate} />

      {/* Monumental Center Armored Security Shield & Heavy Vault Padlock (NO website browser!) */}
      <g filter="url(#svcVectorShadow)">
        <path
          d="M 280 96 L 376 130 V 218 C 376 284 334 328 280 352 C 226 328 184 284 184 218 V 130 Z"
          fill="#082B5E"
          stroke="#38BDF8"
          strokeWidth="3"
        />
        <path
          d="M 280 116 L 358 144 V 216 C 358 270 322 308 280 328 C 238 308 202 270 202 216 V 144 Z"
          fill="#1262D6"
          stroke="#6ED3B1"
          strokeWidth="2"
        />
        {/* Heavy Gold Vault Padlock Inside Shield */}
        <path
          d="M 256 206 V 184 A 24 24 0 0 1 304 184 V 206"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect x="242" y="204" width="76" height="62" rx="8" fill="#F4D348" stroke="#082B5E" strokeWidth="2.4" />
        <circle cx="280" cy="230" r="8" fill="#082B5E" />
        <path d="M 277 234 L 275 250 H 285 L 283 234 Z" fill="#082B5E" />
        <text x="280" y="290" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
          ZERO-TRUST VAULT
        </text>
      </g>

      {/* 01 Top-Left Pink OWASP Pen-Test Radar Target */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(0)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 0 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="38" y="74" width="98" height="68" rx="8" fill="#D63384" stroke={capIdx === 0 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <circle cx="87" cy="99" r="15" fill="#082B5E" stroke="#FFFFFF" strokeWidth="1.6" />
        <circle cx="87" cy="99" r="7" fill="none" stroke="#6ED3B1" strokeWidth="1.4" />
        <circle cx="87" cy="99" r="2.5" fill="#F4D348" />
        <text x="87" y="131" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">OWASP SCAN</text>
      </motion.g>

      {/* 02 Bottom-Left Gold Encryption Key Circle */}
      <AmbientFloat animate={animate} amplitude={4} duration={4} filter="url(#svcVectorShadow)">
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(1)}
          animate={{ scale: capIdx === 1 ? 1.07 : 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle cx="87" cy="332" r="38" fill="#FFFFFF" stroke={capIdx === 1 ? "#B91C1C" : "#1262D6"} strokeWidth={capIdx === 1 ? 3 : 2} />
          <circle cx="74" cy="327" r="8" fill="#F4D348" stroke="#082B5E" strokeWidth="1.8" />
          <line x1="82" y1="327" x2="107" y2="327" stroke="#082B5E" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="97" y1="327" x2="97" y2="334" stroke="#082B5E" strokeWidth="2.4" />
          <text x="87" y="355" textAnchor="middle" fontSize="8" fontWeight="700" fill="#082B5E" fontFamily="monospace">AES-256</text>
        </motion.g>
      </AmbientFloat>

      {/* 03 Top-Right Mint Compliance Shield Medallion */}
      <AmbientFloat animate={animate} amplitude={-4} duration={3.8} filter="url(#svcVectorShadow)">
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(2)}
          animate={{ scale: capIdx === 2 ? 1.07 : 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <rect x="424" y="74" width="98" height="68" rx="8" fill="#6ED3B1" stroke={capIdx === 2 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
          <circle cx="473" cy="99" r="13" fill="#082B5E" />
          <polyline points="467,99 471,103 479,94" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="473" y="131" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">ISO · HIPAA</text>
        </motion.g>
      </AmbientFloat>

      {/* 04 Bottom-Right Purple SIEM Pulse Monitor */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(3)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 3 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="424" y="298" width="98" height="68" rx="8" fill="#8B77C8" stroke={capIdx === 3 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <polyline points="436,326 452,326 460,310 468,338 476,320 486,326 510,326" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="473" y="354" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">SIEM WATCH</text>
      </motion.g>
    </VectorStageShell>
  );
}

/**
 * 08. Data Engineering — Separated 3-Tier Lakehouse Stack + ELT Pipes + Lineage & BI
 */
export function DataStage({ service, capIdx, onSelectCap, animate }: SceneStageProps) {
  const tiers = [
    {
      y: 132,
      wallFill: "#D97706",
      topFill: "#F4D348",
      stroke: "#082B5E",
      labelColor: "#082B5E",
      label: "BRONZE · RAW",
    },
    {
      y: 196,
      wallFill: "#1262D6",
      topFill: "#38BDF8",
      stroke: "#082B5E",
      labelColor: "#FFFFFF",
      label: "SILVER · CLEAN",
    },
    {
      y: 260,
      wallFill: "#082B5E",
      topFill: "#6ED3B1",
      stroke: "#082B5E",
      labelColor: "#6ED3B1",
      label: "GOLD · BI READY",
    },
  ];

  return (
    <VectorStageShell
      service={service}
      capIdx={capIdx}
      ariaLabel="Interactive Data Engineering vector illustration showing ETL ingestion pipes, Bronze Silver Gold lakehouse layers, PII governance, and executive BI"
      badgeLogo="postgresql"
    >
      {/* Background Hexagonal Lakehouse Mesh (Symmetrical around cx=280, centered in open gap) */}
      <VectorDataHex cx={136} cy={218} radius={42} stroke="#93B7DB" fill="none" rotateDir={1} duration={32} animate={animate} />
      <VectorDataHex cx={424} cy={218} radius={42} stroke="#93B7DB" fill="#D6E6F7" rotateDir={-1} duration={24} animate={animate} />

      {/* Symmetrical Orthogonal Data Pipes (x=178 left trunk, x=382 right trunk) */}
      <g fill="none" stroke="#0B2A53" strokeWidth="1.8" className="dark:stroke-slate-400">
        <path d="M 148 108 L 178 108 L 178 156 L 206 156" />
        <path d="M 354 220 L 382 220 L 382 108 L 426 108" />
        <path d="M 206 284 L 178 284 L 178 328 L 148 328" />
        <path d="M 354 284 L 382 284 L 382 328 L 412 328" />
      </g>

      <g aria-hidden="true">
        <AmbientPacket animate={animate} r={3.4} fill="#F4D348" cx={[148, 178, 178, 206]} cy={[108, 108, 156, 156]} opacity={[0.2, 1, 1, 0.2]} duration={2} />
        <AmbientPacket animate={animate} r={3.4} fill="#38BDF8" cx={[354, 382, 382, 426]} cy={[220, 220, 108, 108]} opacity={[0.2, 1, 1, 0.2]} duration={2} delay={0.4} />
        <AmbientPacket animate={animate} r={3.4} fill="#6ED3B1" cx={[206, 178, 178, 148]} cy={[284, 284, 328, 328]} opacity={[0.2, 1, 1, 0.2]} duration={2.1} delay={0.8} />
        <AmbientPacket animate={animate} r={3.4} fill="#D63384" cx={[354, 382, 382, 412]} cy={[284, 284, 328, 328]} opacity={[0.2, 1, 1, 0.2]} duration={2.1} delay={1.1} />
      </g>

      {/* Centerpiece: Separated 3-Tier Lakehouse Cylinder Stack Centered at (280, 212) */}
      <AmbientFloat animate={animate} amplitude={-3} duration={4} filter="url(#svcVectorShadow)">
        {[...tiers].reverse().map((tier) => (
          <g key={tier.label}>
            <path
              d={`M 206 ${tier.y} v30 c0 10 33 18 74 18 s74 -8 74 -18 v-30`}
              fill={tier.wallFill}
              stroke={tier.stroke}
              strokeWidth="2"
            />
            <ellipse
              cx="280"
              cy={tier.y}
              rx="74"
              ry="17"
              fill={tier.topFill}
              stroke={tier.stroke}
              strokeWidth="2"
            />
            <text
              x="280"
              y={tier.y + 34}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill={tier.labelColor}
              fontFamily="monospace"
            >
              {tier.label}
            </text>
          </g>
        ))}
      </AmbientFloat>

      {/* 01 Top-Left Purple ELT Streams Ingestion Card (Center: 94, 108) */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(0)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 0 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="40" y="76" width="108" height="64" rx="8" fill="#8B77C8" stroke={capIdx === 0 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <line x1="54" y1="94" x2="134" y2="94" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="7 4" strokeLinecap="round" />
        <line x1="54" y1="108" x2="134" y2="108" stroke="#F4D348" strokeWidth="3" strokeDasharray="7 4" strokeLinecap="round" />
        <text x="94" y="129" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">ELT STREAMS</text>
      </motion.g>

      {/* 02 Bottom-Left Mint Medallion Lineage Card (Center: 94, 328) */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(1)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 1 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="40" y="296" width="108" height="64" rx="8" fill="#6ED3B1" stroke={capIdx === 1 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <line x1="64" y1="320" x2="124" y2="320" stroke="#082B5E" strokeWidth="2.2" />
        <circle cx="64" cy="320" r="9" fill="#F4D348" stroke="#082B5E" strokeWidth="1.8" />
        <circle cx="94" cy="320" r="9" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.8" />
        <circle cx="124" cy="320" r="9" fill="#082B5E" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="94" y="347" textAnchor="middle" fontSize="8" fontWeight="700" fill="#082B5E" fontFamily="monospace">MEDALLION</text>
      </motion.g>

      {/* 03 Bottom-Right Pink PII Masking Governance Card (Center: 466, 328 — Mirror of 94) */}
      <motion.g
        className="cursor-pointer"
        onClick={() => onSelectCap?.(2)}
        whileHover={{ scale: 1.06 }}
        animate={{ scale: capIdx === 2 ? 1.07 : 1 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        filter="url(#svcVectorShadow)"
      >
        <rect x="412" y="296" width="108" height="64" rx="8" fill="#D63384" stroke={capIdx === 2 ? "#082B5E" : "#FFFFFF"} strokeWidth={2.5} />
        <rect x="424" y="308" width="84" height="22" rx="4" fill="#082B5E" />
        <text x="466" y="322" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F4D348" fontFamily="monospace">••••-5821</text>
        <text x="466" y="347" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">PII MASKED</text>
      </motion.g>

      {/* 04 Top-Right White Executive BI Pie Analytics Medallion (Center: 466, 108 — Mirror of 94) */}
      <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#svcVectorShadow)">
        <motion.g
          className="cursor-pointer"
          onClick={() => onSelectCap?.(3)}
          animate={{ scale: capIdx === 3 ? 1.07 : 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle cx="466" cy="108" r="40" fill="#FFFFFF" stroke={capIdx === 3 ? "#0E7490" : "#E2E8F0"} strokeWidth={capIdx === 3 ? 2.8 : 1} />
          <circle cx="466" cy="102" r="20" fill="#38BDF8" stroke="#082B5E" strokeWidth="1.8" />
          <path d="M 466 102 L 466 82 A 20 20 0 0 1 486 102 Z" fill="#F4D348" stroke="#082B5E" strokeWidth="1.8" />
          <path d="M 466 102 L 486 102 A 20 20 0 0 1 454 118 Z" fill="#6ED3B1" stroke="#082B5E" strokeWidth="1.8" />
          <text x="466" y="135" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#082B5E" fontFamily="monospace">EXEC BI</text>
        </motion.g>
      </AmbientFloat>
    </VectorStageShell>
  );
}
