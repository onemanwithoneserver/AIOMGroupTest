import { memo, useMemo, useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  AiStage,
  CloudStage,
  DataStage,
  MobileStage,
  SecurityStage,
  UiUxStage,
  WebStage,
} from "./ServiceVectorScenes";
import { AmbientFloat, AmbientPacket, VectorGear } from "./VectorPrimitives";
import type { ShowcaseServiceItem } from "./services";

export interface ServiceVisualProps {
  service: ShowcaseServiceItem;
  activeCapIdx: number;
  onSelectCap?: (idx: number) => void;
  compact?: boolean;
}

const SoftwareIdeCodeBars = memo(function SoftwareIdeCodeBars({ animate }: { animate: boolean }) {
  const animObj = useMemo(() => (animate ? { opacity: [0.55, 1, 0.55] } : undefined), [animate]);
  return (
    <>
      {[
        { x: 150, y: 162, w: 72, d: 0 },
        { x: 150, y: 170, w: 122, d: 0.15 },
        { x: 150, y: 178, w: 96, d: 0.3 },
        { x: 150, y: 186, w: 62, d: 0.45 },
      ].map((bar) => (
        <motion.rect
          key={bar.y}
          x={bar.x}
          y={bar.y}
          width={bar.w}
          height="4.5"
          rx="2"
          fill="#DCEBFA"
          animate={animObj}
          transition={{ duration: 2.2, delay: bar.d, repeat: Infinity }}
        />
      ))}
    </>
  );
});

const SoftwarePhoneBars = memo(function SoftwarePhoneBars({ animate }: { animate: boolean }) {
  const animObj = useMemo(() => (animate ? { opacity: [0.6, 1, 0.6] } : undefined), [animate]);
  return (
    <>
      {[
        { x: 117, y: 238, w: 34, c: "#1262D6" },
        { x: 117, y: 245, w: 28, c: "#93B7DB" },
        { x: 117, y: 252, w: 46, c: "#1262D6" },
        { x: 117, y: 259, w: 38, c: "#93B7DB" },
        { x: 142, y: 278, w: 38, c: "#1262D6" },
        { x: 142, y: 285, w: 30, c: "#1262D6" },
        { x: 142, y: 292, w: 40, c: "#93B7DB" },
        { x: 117, y: 318, w: 42, c: "#1262D6" },
        { x: 117, y: 325, w: 56, c: "#93B7DB" },
        { x: 117, y: 332, w: 36, c: "#1262D6" },
      ].map((bar, bIdx) => (
        <motion.rect
          key={bIdx}
          x={bar.x}
          y={bar.y}
          width={bar.w}
          height="4"
          rx="2"
          fill={bar.c}
          animate={animObj}
          transition={{ duration: 2, delay: (bIdx % 4) * 0.25, repeat: Infinity }}
        />
      ))}
    </>
  );
});

const SoftwareSpinner = memo(function SoftwareSpinner({ animate }: { animate: boolean }) {
  const styleObj = useMemo(
    () => ({ transformBox: "fill-box" as const, transformOrigin: "center" as const }),
    []
  );
  const animObj = useMemo(() => (animate ? { rotate: 360 } : undefined), [animate]);
  const transObj = useMemo(() => ({ duration: 10, repeat: Infinity, ease: "linear" as const }), []);

  return (
    <motion.g style={styleObj} initial={{ rotate: 0 }} animate={animObj} transition={transObj}>
      <circle
        cx="453"
        cy="240"
        r="14"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeDasharray="64 20"
      />
    </motion.g>
  );
});

interface InnerStageProps {
  service: ShowcaseServiceItem;
  capIdx: number;
  onSelectCap?: (idx: number) => void;
  animate: boolean;
  compact?: boolean;
}

function SoftwareStage({ service, capIdx, onSelectCap, animate }: InnerStageProps) {
  const cap = service.capabilities[capIdx] ?? service.capabilities[0];

  return (
    <div className="relative flex h-full min-h-[364px] w-full flex-col justify-between select-none">
      {/* Unboxed Animated Vector Engineering Scene */}
      <div className="relative flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 560 430"
          className="h-auto w-full max-w-[490px] overflow-visible"
          role="img"
          aria-label="Interactive software development architecture illustration"
        >
          <defs>
            <filter id="swCardShadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0F172A" floodOpacity="0.14" />
            </filter>
          </defs>

          {/* Subtle Concentric Light Backdrop Rings */}
          <circle cx="280" cy="215" r="195" fill="none" stroke="#94A3B8" strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="280" cy="215" r="145" fill="none" stroke="#94A3B8" strokeOpacity="0.1" strokeWidth="1" />

          {/* Background Rotating Hollow & Pastel Gears */}
          <VectorGear
            cx={225}
            cy={115}
            outerR={64}
            innerR={50}
            holeR={25}
            teeth={9}
            fill="none"
            stroke="#93B7DB"
            strokeWidth={2}
            rotateDir={1}
            duration={34}
            animate={animate}
          />
          <VectorGear
            cx={112}
            cy={290}
            outerR={58}
            innerR={45}
            holeR={22}
            teeth={8}
            fill="none"
            stroke="#93B7DB"
            strokeWidth={2}
            rotateDir={-1}
            duration={28}
            animate={animate}
          />
          <VectorGear
            cx={455}
            cy={182}
            outerR={34}
            innerR={25}
            holeR={11}
            teeth={8}
            fill="#93BAE3"
            rotateDir={1}
            duration={22}
            animate={animate}
          />

          {/* PCB Circuit Trace Lines & Animated Signal Packets */}
          <g fill="none" stroke="#0B2A53" strokeWidth="1.6" className="dark:stroke-slate-400">
            <path d="M 96 142 L 96 108 L 146 108" />
            <circle cx="149" cy="108" r="2.8" fill="#FFFFFF" className="dark:fill-slate-900" />
            <path d="M 294 94 L 410 94 L 410 144" />
            <circle cx="410" cy="147" r="2.8" fill="#FFFFFF" className="dark:fill-slate-900" />
            <path d="M 294 102 L 424 102 L 424 134" />
            <path d="M 206 322 L 320 322 L 336 338 L 414 338" />
            <circle cx="203" cy="322" r="2.8" fill="#FFFFFF" className="dark:fill-slate-900" />
            <circle cx="417" cy="338" r="2.8" fill="#FFFFFF" className="dark:fill-slate-900" />
          </g>

          <g aria-hidden="true">
            <AmbientPacket animate={animate} r={3.2} fill="#1262D6" cx={[96, 96, 148]} cy={[142, 108, 108]} duration={2.4} />
            <AmbientPacket animate={animate} r={3.2} fill="#F4D348" cx={[294, 410, 410]} cy={[94, 94, 146]} duration={2.6} delay={0.5} />
            <AmbientPacket animate={animate} r={3.2} fill="#4CC39E" cx={[204, 320, 336, 416]} cy={[322, 322, 338, 338]} opacity={[0, 1, 1, 0]} duration={2.8} delay={0.9} />
          </g>

          {/* Left Yellow Chat Bubble + Code Brackets + Blue Lines */}
          <AmbientFloat animate={animate} amplitude={-4} duration={3.6}>
            <polygon points="44,142 82,142 82,164 56,164 48,171 48,164 44,164" fill="#F4D348" />
            <line x1="50" y1="149" x2="76" y2="149" stroke="#7A6510" strokeWidth="1.4" />
            <line x1="50" y1="154" x2="76" y2="154" stroke="#7A6510" strokeWidth="1.4" />
            <line x1="50" y1="159" x2="68" y2="159" stroke="#7A6510" strokeWidth="1.4" />
          </AmbientFloat>

          <g stroke="#0B2A53" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" className="dark:stroke-sky-300">
            <polyline points="92,175 81,184 92,193" />
            <polyline points="103,175 114,184 103,193" />
          </g>

          <g fill="#1262D6">
            <rect x="46" y="206" width="52" height="3.5" rx="1.5" />
            <rect x="46" y="213" width="44" height="3.5" rx="1.5" />
            <rect x="46" y="220" width="52" height="3.5" rx="1.5" />
            <rect x="46" y="227" width="38" height="3.5" rx="1.5" />
          </g>

          {/* Main Cobalt-Blue IDE / Web Window */}
          <g filter="url(#swCardShadow)">
            <rect x="132" y="130" width="302" height="178" rx="8" fill="#1262D6" />
            <path d="M132 138 a8 8 0 0 1 8 -8 h286 a8 8 0 0 1 8 8 v10 h-302 z" fill="#082B5E" />
            <path d="M142 136 l5 5 m0 -5 l-5 5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="155" cy="138.5" r="2.6" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="163" y1="141" x2="169" y2="141" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* Animated White/Sky Code Bars Inside Main IDE Window */}
          <SoftwareIdeCodeBars animate={animate} />

          {/* Speech Bubble + Lines Below Top Code */}
          <polygon points="196,204 226,204 226,222 206,222 200,228 200,222 196,222" fill="#DCEBFA" />
          <g fill="#79B4F2">
            <rect x="200" y="209" width="22" height="2" rx="1" />
            <rect x="200" y="213" width="22" height="2" rx="1" />
            <rect x="200" y="217" width="16" height="2" rx="1" />
            <rect x="196" y="232" width="38" height="3.2" rx="1.5" fill="#DCEBFA" />
            <rect x="196" y="239" width="52" height="3.2" rx="1.5" fill="#DCEBFA" />
            <rect x="196" y="246" width="28" height="3.2" rx="1.5" fill="#DCEBFA" />
          </g>

          {/* Middle Right Mini Code Editor Sub-Window (< />) */}
          <g>
            <rect x="314" y="196" width="84" height="72" rx="4" fill="none" stroke="#DCEBFA" strokeWidth="1.6" />
            <line x1="314" y1="208" x2="398" y2="208" stroke="#DCEBFA" strokeWidth="1.4" />
            <text x="320" y="205" fontSize="6" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
              X O _
            </text>
            <rect x="321" y="216" width="34" height="3" rx="1.5" fill="#DCEBFA" />
            <rect x="321" y="222" width="46" height="3" rx="1.5" fill="#DCEBFA" />
            <rect x="348" y="231" width="44" height="30" rx="3" fill="#082B5E" />
            <text x="370" y="250" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
              &lt; &gt;
            </text>
          </g>

          {/* Inner White Cogwheel Inside Desktop Window */}
          <VectorGear
            cx={276}
            cy={276}
            outerR={20}
            innerR={15}
            holeR={6}
            teeth={8}
            fill="none"
            stroke="#DCEBFA"
            strokeWidth={1.8}
            rotateDir={-1}
            duration={16}
            animate={animate}
          />

          {/* Overlapping Bottom-Left Dark-Navy Smartphone Mockup */}
          <g filter="url(#swCardShadow)">
            <rect x="102" y="216" width="96" height="172" rx="8" fill="#082B5E" />
            <rect x="109" y="228" width="82" height="138" rx="4" fill="#FFFFFF" />
            <circle cx="150" cy="377" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="140" y1="222" x2="160" y2="222" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />

            <SoftwarePhoneBars animate={animate} />

            <VectorGear
              cx={126}
              cy={290}
              outerR={9}
              innerR={6.5}
              holeR={2.8}
              teeth={8}
              fill="#B8D1EC"
              rotateDir={1}
              duration={12}
              animate={animate}
            />
          </g>

          {/* Horizontal Phone-to-Desktop Connector */}
          <g>
            <line x1="158" y1="268" x2="278" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="278" y1="268" x2="278" y2="255" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="278" cy="252" r="2.5" fill="#F4D348" />
          </g>

          {/* Interactive 01: Pink Microservices & Core Module Square */}
          <motion.g
            className="cursor-pointer"
            onClick={() => onSelectCap?.(0)}
            whileHover={{ scale: 1.07 }}
            animate={{ scale: capIdx === 0 ? 1.08 : 1 }}
            style={{ originX: "276px", originY: "212px" }}
          >
            <rect
              x="252"
              y="188"
              width="48"
              height="48"
              rx="6"
              fill="#D63384"
              stroke={capIdx === 0 ? "#FFFFFF" : "none"}
              strokeWidth={capIdx === 0 ? 2.5 : 0}
            />
            <circle cx="276" cy="204" r="10" fill="#38BDF8" />
            <text x="276" y="207" textAnchor="middle" fontSize="8" fontWeight="700" fill="#082B5E" fontFamily="monospace">
              &lt;/&gt;
            </text>
            <rect x="263" y="216" width="26" height="12" rx="4" fill="#F4D348" />
            <circle cx="269" cy="222" r="2" fill="#D63384" />
            <circle cx="283" cy="222" r="2" fill="#0F766E" />
          </motion.g>

          {/* Interactive 02: Purple Cloud Deployment + Top-Right White API Medallion */}
          <motion.g
            className="cursor-pointer"
            onClick={() => onSelectCap?.(1)}
            whileHover={{ scale: 1.06 }}
            animate={{ scale: capIdx === 1 ? 1.08 : 1 }}
            style={{ originX: "375px", originY: "305px" }}
          >
            <rect
              x="338"
              y="285"
              width="74"
              height="40"
              rx="4"
              fill="#8B77C8"
              stroke={capIdx === 1 ? "#FFFFFF" : "none"}
              strokeWidth={capIdx === 1 ? 2.5 : 0}
            />
            <path
              d="M362 310 h26 a6 6 0 0 0 1 -12 a9 9 0 0 0 -17 -2 a7 7 0 0 0 -10 14 z"
              fill="none"
              stroke="#0F172A"
              strokeWidth="1.8"
            />
            <path d="M375 316 v-12 m-4 4 l4 -4 l4 4" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>

          <AmbientFloat animate={animate} amplitude={-5} duration={3.8} filter="url(#swCardShadow)">
            <motion.g
              className="cursor-pointer"
              onClick={() => onSelectCap?.(1)}
              animate={{ scale: capIdx === 1 ? 1.08 : 1 }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <circle
                cx="488"
                cy="78"
                r="36"
                fill="#FFFFFF"
                stroke={capIdx === 1 ? "#4338CA" : "#E2E8F0"}
                strokeWidth={capIdx === 1 ? 2.5 : 1}
              />
              <rect x="466" y="55" width="18" height="22" rx="2" fill="#A78BFA" stroke="#0F172A" strokeWidth="1.4" />
              <rect x="492" y="55" width="18" height="22" rx="2" fill="#FB923C" stroke="#0F172A" strokeWidth="1.4" />
              <circle cx="488" cy="83" r="11" fill="#F4D348" stroke="#0F172A" strokeWidth="1.5" />
              <text x="488" y="86.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A" fontFamily="monospace">
                API
              </text>
            </motion.g>
          </AmbientFloat>

          {/* Interactive 03: Mint Modernization / Iterative Dev Card */}
          <motion.g
            className="cursor-pointer"
            onClick={() => onSelectCap?.(2)}
            whileHover={{ scale: 1.05 }}
            animate={{ scale: capIdx === 2 ? 1.06 : 1 }}
            style={{ originX: "456px", originY: "242px" }}
          >
            <rect x="406" y="224" width="106" height="44" rx="4" fill="#1262D6" />
            <rect
              x="400"
              y="218"
              width="106"
              height="44"
              rx="4"
              fill="#6ED3B1"
              stroke={capIdx === 2 ? "#0F172A" : "none"}
              strokeWidth={capIdx === 2 ? 2 : 0}
            />
            <SoftwareSpinner animate={animate} />
            <text x="453" y="243.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              &lt;/&gt;
            </text>
          </motion.g>

          {/* Right Line Stack + Bottom-Right Mini Gear Card */}
          <g fill="#1262D6">
            <rect x="444" y="280" width="54" height="3.2" rx="1.5" />
            <rect x="444" y="286" width="38" height="3.2" rx="1.5" />
            <rect x="444" y="292" width="54" height="3.2" rx="1.5" />
            <rect x="444" y="298" width="44" height="3.2" rx="1.5" />
          </g>
          <g>
            <rect x="444" y="314" width="52" height="38" rx="4" fill="#FFFFFF" stroke="#93B7DB" strokeWidth="1.4" />
            <line x1="444" y1="322" x2="496" y2="322" stroke="#93B7DB" strokeWidth="1.2" />
            <VectorGear
              cx={470}
              cy={337}
              outerR={9}
              innerR={6.5}
              holeR={2.8}
              teeth={8}
              fill="#B8D1EC"
              rotateDir={-1}
              duration={14}
              animate={animate}
            />
          </g>

          {/* Interactive 04: Yellow Verified Code Security Circle */}
          <motion.g
            className="cursor-pointer"
            onClick={() => onSelectCap?.(3)}
            whileHover={{ scale: 1.07 }}
            animate={{ scale: capIdx === 3 ? 1.08 : 1 }}
            style={{ originX: "354px", originY: "138px" }}
            filter="url(#swCardShadow)"
          >
            <circle
              cx="354"
              cy="138"
              r="38"
              fill="#F4D348"
              stroke={capIdx === 3 ? "#082B5E" : "#1262D6"}
              strokeWidth={capIdx === 3 ? 3 : 2}
            />
            <rect x="332" y="122" width="36" height="24" rx="3" fill="none" stroke="#0F172A" strokeWidth="1.8" />
            <line x1="344" y1="152" x2="358" y2="152" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <text x="348" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              &lt;/&gt;
            </text>
            <path
              d="M362 117 l12 4 v9 c0 7 -5 12 -12 15 c-7 -3 -12 -8 -12 -15 v-9 z"
              fill="#FEF08A"
              stroke="#0F172A"
              strokeWidth="1.6"
            />
            <polyline points="357,131 361,135 368,127" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>

          {/* Floating Bottom-Left White Circular Code Window Medallion */}
          <AmbientFloat animate={animate} amplitude={5} duration={4.2} filter="url(#swCardShadow)">
            <g className="cursor-pointer" onClick={() => onSelectCap?.(0)}>
              <circle cx="58" cy="368" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
              <rect x="37" y="352" width="42" height="27" rx="3" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
              <rect x="42" y="347" width="32" height="24" rx="2" fill="#F4D348" stroke="#0F172A" strokeWidth="1.5" />
              <rect x="42" y="347" width="32" height="6" fill="#EF4444" stroke="#0F172A" strokeWidth="1.3" />
              <text x="58" y="365" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">
                &lt;/&gt;
              </text>
              <line x1="50" y1="384" x2="66" y2="384" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </AmbientFloat>
        </svg>
      </div>

      {/* Synchronized Context Pill Bar */}
      <div className="mt-2 flex items-center justify-between gap-3 rounded-[8px] bg-[var(--surface-solid)] px-3.5 py-2.5 text-[11.5px] shadow-[0_6px_20px_-6px_rgba(15,23,42,0.10),0_1px_4px_rgba(15,23,42,0.05)] dark:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)]">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-[4px] bg-[#4338CA] font-mono text-[10px] font-bold text-white">
            0{capIdx + 1}
          </span>
          <span className="truncate font-bold text-[#0F172A] dark:text-white">
            {cap.title}
          </span>
        </div>
        <span className="shrink-0 font-mono text-[10.5px] font-bold text-[#0F766E] dark:text-teal-300">
          {cap.signalMetric}
        </span>
      </div>
    </div>
  );
}

export const ServiceVisual = memo(function ServiceVisual({
  service,
  activeCapIdx,
  onSelectCap,
  compact = false,
}: ServiceVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.18 });
  const reducedMotion = useReducedMotion();
  const animate = !reducedMotion;

  const props: InnerStageProps = {
    service,
    capIdx: activeCapIdx,
    onSelectCap,
    animate,
    compact,
  };

  let stage: React.ReactNode;
  switch (service.id) {
    case "software":
      stage = <SoftwareStage {...props} />;
      break;
    case "ai":
      stage = <AiStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
    case "cloud":
      stage = <CloudStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
    case "mobile":
      stage = <MobileStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
    case "web":
      stage = <WebStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
    case "uiux":
      stage = <UiUxStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
    case "cybersecurity":
      stage = <SecurityStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
    case "data":
      stage = <DataStage service={service} capIdx={activeCapIdx} onSelectCap={onSelectCap} animate={animate} />;
      break;
  }

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={
          isInView || reducedMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.96, y: 12 }
        }
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        {stage}
      </motion.div>
    </AnimatePresence>
  );
});
