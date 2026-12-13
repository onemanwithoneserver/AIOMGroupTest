import { memo, useMemo } from "react";
import { motion } from "motion/react";
import { TechLogo, type ShowcaseLogoKey } from "./TechLogo";
import type { ShowcaseServiceItem } from "./services";

/**
 * Memoized infinite vertical float wrapper so interactive parent updates
 * (`capIdx` changes) never restart continuous floating animations.
 */
export const AmbientFloat = memo(function AmbientFloat({
  animate,
  amplitude = -4,
  duration = 3.8,
  filter,
  children,
}: {
  animate: boolean;
  amplitude?: number;
  duration?: number;
  filter?: string;
  children: React.ReactNode;
}) {
  const animObj = useMemo(
    () => (animate ? { y: [0, amplitude, 0] } : undefined),
    [animate, amplitude]
  );
  const transObj = useMemo(
    () => ({ duration, repeat: Infinity, ease: "easeInOut" as const }),
    [duration]
  );

  return (
    <motion.g animate={animObj} transition={transObj} filter={filter}>
      {children}
    </motion.g>
  );
});

/**
 * Memoized infinite telemetry signal packet dot so parent re-renders
 * never reset circuit trace progress.
 */
export const AmbientPacket = memo(function AmbientPacket({
  animate,
  r = 3.4,
  fill,
  cx,
  cy,
  opacity,
  duration,
  delay = 0,
}: {
  animate: boolean;
  r?: number;
  fill: string;
  cx: number[];
  cy: number[];
  opacity?: number[];
  duration: number;
  delay?: number;
}) {
  const cxKey = cx.join(",");
  const cyKey = cy.join(",");
  const opKey = (opacity ?? [0, 1, 0]).join(",");

  const animObj = useMemo(
    () => ({ cx, cy, opacity: opacity ?? [0, 1, 0] }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cxKey, cyKey, opKey]
  );
  const transObj = useMemo(
    () => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const }),
    [duration, delay]
  );

  if (!animate) return null;
  return <motion.circle r={r} fill={fill} animate={animObj} transition={transObj} />;
});

export const VectorGear = memo(function VectorGear({
  cx,
  cy,
  outerR,
  innerR,
  holeR,
  teeth = 8,
  fill,
  stroke,
  strokeWidth = 2,
  rotateDir = 1,
  duration = 20,
  animate,
}: {
  cx: number;
  cy: number;
  outerR: number;
  innerR: number;
  holeR: number;
  teeth?: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  rotateDir?: 1 | -1;
  duration?: number;
  animate: boolean;
}) {
  const pointsStr = useMemo(() => {
    const pts: string[] = [];
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step - step * 0.28;
      const a1 = i * step - step * 0.14;
      const a2 = i * step + step * 0.14;
      const a3 = i * step + step * 0.28;
      pts.push(
        `${(cx + Math.cos(a0) * innerR).toFixed(1)},${(cy + Math.sin(a0) * innerR).toFixed(1)}`,
        `${(cx + Math.cos(a1) * outerR).toFixed(1)},${(cy + Math.sin(a1) * outerR).toFixed(1)}`,
        `${(cx + Math.cos(a2) * outerR).toFixed(1)},${(cy + Math.sin(a2) * outerR).toFixed(1)}`,
        `${(cx + Math.cos(a3) * innerR).toFixed(1)},${(cy + Math.sin(a3) * innerR).toFixed(1)}`
      );
    }
    return pts.join(" ");
  }, [cx, cy, outerR, innerR, teeth]);

  const styleObj = useMemo(
    () => ({ transformBox: "fill-box" as const, transformOrigin: "center" as const }),
    []
  );
  const animObj = useMemo(
    () => (animate ? { rotate: rotateDir * 360 } : undefined),
    [animate, rotateDir]
  );
  const transObj = useMemo(
    () => ({ duration, repeat: Infinity, ease: "linear" as const }),
    [duration]
  );

  return (
    <motion.g style={styleObj} initial={{ rotate: 0 }} animate={animObj} transition={transObj}>
      <polygon
        points={pointsStr}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? strokeWidth : 0}
        strokeLinejoin="round"
      />
      <circle
        cx={cx}
        cy={cy}
        r={holeR}
        fill={stroke ? "none" : "rgba(255,255,255,0.92)"}
        stroke={stroke}
        strokeWidth={stroke ? strokeWidth : 0}
      />
    </motion.g>
  );
});

interface EmblemProps {
  cx: number;
  cy: number;
  radius: number;
  stroke?: string;
  fill?: string;
  rotateDir?: 1 | -1;
  duration?: number;
  animate: boolean;
}

const RotatingBackdrop = memo(function RotatingBackdrop({
  rotateDir = 1,
  duration = 30,
  animate,
  children,
}: Pick<EmblemProps, "cx" | "cy" | "rotateDir" | "duration" | "animate"> & {
  children: React.ReactNode;
}) {
  const styleObj = useMemo(
    () => ({ transformBox: "fill-box" as const, transformOrigin: "center" as const }),
    []
  );
  const animObj = useMemo(
    () => (animate ? { rotate: rotateDir * 360 } : undefined),
    [animate, rotateDir]
  );
  const transObj = useMemo(
    () => ({ duration, repeat: Infinity, ease: "linear" as const }),
    [duration]
  );

  return (
    <motion.g style={styleObj} initial={{ rotate: 0 }} animate={animObj} transition={transObj}>
      {children}
    </motion.g>
  );
});

function regularPolygonPoints(
  cx: number,
  cy: number,
  radius: number,
  sides: number,
  offsetRad = 0
) {
  return Array.from({ length: sides }, (_, i) => {
    const a = (i * Math.PI * 2) / sides + offsetRad;
    return `${(cx + Math.cos(a) * radius).toFixed(1)},${(cy + Math.sin(a) * radius).toFixed(1)}`;
  }).join(" ");
}

/** AI Solutions — Rotating neural synapse ring & 4-point AI star emblem */
export function VectorNeuralOrbit({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 30,
  animate,
}: EmblemProps) {
  const starR = radius * 0.44;
  const inner = radius * 0.16;
  const d = [
    `M ${cx} ${cy - starR}`,
    `Q ${cx} ${cy} ${cx + starR} ${cy}`,
    `Q ${cx} ${cy} ${cx} ${cy + starR}`,
    `Q ${cx} ${cy} ${cx - starR} ${cy}`,
    `Q ${cx} ${cy} ${cx} ${cy - starR} Z`,
  ].join(" ");

  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <circle cx={cx} cy={cy} r={radius} fill={fill} stroke={stroke} strokeWidth="2" strokeDasharray="10 7" />
      <circle cx={cx} cy={cy} r={radius * 0.66} fill="none" stroke={stroke} strokeWidth="1.5" />
      <path d={d} fill={fill === "none" ? stroke : "#FFFFFF"} fillOpacity={fill === "none" ? 0.25 : 0.72} stroke={stroke} strokeWidth="1.6" />
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={cx + Math.cos(rad) * radius}
            cy={cy + Math.sin(rad) * radius}
            r={Math.max(3, inner * 0.45)}
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="1.8"
          />
        );
      })}
    </RotatingBackdrop>
  );
}

/** Cloud Services — Rotating orbital node halo */
export function VectorCloudHalo({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 32,
  animate,
}: EmblemProps) {
  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <circle cx={cx} cy={cy} r={radius} fill={fill} stroke={stroke} strokeWidth="1.8" strokeDasharray="14 6 4 6" />
      <ellipse cx={cx} cy={cy} rx={radius * 0.85} ry={radius * 0.36} fill="none" stroke={stroke} strokeWidth="1.5" />
      <ellipse cx={cx} cy={cy} rx={radius * 0.36} ry={radius * 0.85} fill="none" stroke={stroke} strokeWidth="1.5" />
      {[45, 225].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={cx + Math.cos(rad) * radius}
            cy={cy + Math.sin(rad) * radius}
            r="4.2"
            fill="#38BDF8"
            stroke={stroke}
            strokeWidth="1.5"
          />
        );
      })}
    </RotatingBackdrop>
  );
}

/** Mobile App Development — Animated concentric signal waves & compass sweep */
export function VectorSignalRings({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 28,
  animate,
}: EmblemProps) {
  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <circle cx={cx} cy={cy} r={radius} fill={fill} stroke={stroke} strokeWidth="1.8" strokeDasharray="24 12" />
      <circle cx={cx} cy={cy} r={radius * 0.68} fill="none" stroke={stroke} strokeWidth="1.8" strokeDasharray="16 10" />
      <circle cx={cx} cy={cy} r={radius * 0.36} fill="none" stroke={stroke} strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="4.5" fill={stroke} />
    </RotatingBackdrop>
  );
}

/** Web Development — Rotating wireframe globe reticle */
export function VectorWebGrid({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 34,
  animate,
}: EmblemProps) {
  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <circle cx={cx} cy={cy} r={radius} fill={fill} stroke={stroke} strokeWidth="2" />
      <ellipse cx={cx} cy={cy} rx={radius * 0.48} ry={radius} fill="none" stroke={stroke} strokeWidth="1.6" />
      <line x1={cx - radius} y1={cy} x2={cx + radius} y2={cy} stroke={stroke} strokeWidth="1.6" />
      <line x1={cx} y1={cy - radius} x2={cx} y2={cy + radius} stroke={stroke} strokeWidth="1.4" strokeDasharray="4 4" />
    </RotatingBackdrop>
  );
}

/** UI/UX Design — Geometric aperture / design-token rosette */
export function VectorDesignFlower({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 30,
  animate,
}: EmblemProps) {
  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <circle cx={cx} cy={cy} r={radius} fill={fill} stroke={stroke} strokeWidth="1.6" strokeDasharray="6 6" />
      {[0, 60, 120].map((deg) => (
        <ellipse
          key={deg}
          cx={cx}
          cy={cy}
          rx={radius * 0.78}
          ry={radius * 0.3}
          transform={`rotate(${deg} ${cx} ${cy})`}
          fill="none"
          stroke={stroke}
          strokeWidth="1.7"
        />
      ))}
      <circle cx={cx} cy={cy} r={radius * 0.16} fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
    </RotatingBackdrop>
  );
}

/** Cybersecurity — Octagonal vault dial & sonar perimeter lock */
export function VectorShieldReticle({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 32,
  animate,
}: EmblemProps) {
  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <polygon
        points={regularPolygonPoints(cx, cy, radius, 8, -Math.PI / 8)}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={radius * 0.68} fill="none" stroke={stroke} strokeWidth="1.6" strokeDasharray="12 6" />
      <line x1={cx - radius * 0.85} y1={cy} x2={cx + radius * 0.85} y2={cy} stroke={stroke} strokeWidth="1.2" strokeDasharray="3 5" />
      <line x1={cx} y1={cy - radius * 0.85} x2={cx} y2={cy + radius * 0.85} stroke={stroke} strokeWidth="1.2" strokeDasharray="3 5" />
    </RotatingBackdrop>
  );
}

/** Data Engineering — Hexagonal lakehouse mesh & inner concentric ring */
export function VectorDataHex({
  cx,
  cy,
  radius,
  stroke = "#93B7DB",
  fill = "none",
  rotateDir = 1,
  duration = 30,
  animate,
}: EmblemProps) {
  return (
    <RotatingBackdrop cx={cx} cy={cy} rotateDir={rotateDir} duration={duration} animate={animate}>
      <polygon
        points={regularPolygonPoints(cx, cy, radius, 6)}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points={regularPolygonPoints(cx, cy, radius * 0.62, 6, Math.PI / 6)}
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={radius * 0.24} fill="#FFFFFF" stroke={stroke} strokeWidth="1.6" />
    </RotatingBackdrop>
  );
}

export function VectorWindowFrame({
  x = 132,
  y = 130,
  width = 302,
  height = 178,
  bodyFill = "#1262D6",
  headerFill = "#082B5E",
}: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  bodyFill?: string;
  headerFill?: string;
}) {
  return (
    <g filter="url(#svcVectorShadow)">
      <rect x={x} y={y} width={width} height={height} rx="8" fill={bodyFill} />
      <path
        d={`M${x} ${y + 8} a8 8 0 0 1 8 -8 h${width - 16} a8 8 0 0 1 8 8 v10 h-${width} z`}
        fill={headerFill}
      />
      <path
        d={`M${x + 10} ${y + 6} l5 5 m0 -5 l-5 5`}
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle
        cx={x + 23}
        cy={y + 8.5}
        r="2.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
      <line
        x1={x + 31}
        y1={y + 11}
        x2={x + 37}
        y2={y + 11}
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
    </g>
  );
}

export function VectorStageShell({
  service,
  capIdx,
  ariaLabel,
  badgeLogo,
  children,
}: {
  service: ShowcaseServiceItem;
  capIdx: number;
  ariaLabel: string;
  badgeLogo: ShowcaseLogoKey;
  children: React.ReactNode;
}) {
  const cap = service.capabilities[capIdx] ?? service.capabilities[0];

  return (
    <div className="relative flex h-full min-h-[364px] w-full flex-col justify-between select-none">
      <div className="relative flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 560 430"
          className="h-auto w-full max-w-[490px] overflow-visible"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            <filter id="svcVectorShadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="8"
                floodColor="#0F172A"
                floodOpacity="0.14"
              />
            </filter>
          </defs>

          {/* Subtle Concentric Rings Matching Software Development Stage */}
          <circle
            cx="280"
            cy="215"
            r="195"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <circle
            cx="280"
            cy="215"
            r="145"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {children}
        </svg>
      </div>

      {/* Synchronized Context Pill Bar */}
      <div className="mt-2 flex items-center justify-between gap-3 rounded-[8px] bg-[var(--surface-solid)] px-3.5 py-2.5 text-[11.5px] shadow-[0_6px_20px_-6px_rgba(15,23,42,0.10),0_1px_4px_rgba(15,23,42,0.05)] dark:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)]">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="grid h-5 w-5 shrink-0 place-items-center rounded-[4px] font-mono text-[10px] font-bold text-white"
            style={{ backgroundColor: service.accent }}
          >
            0{capIdx + 1}
          </span>
          <span className="truncate font-bold text-[#0F172A] dark:text-white">
            {cap.title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className="font-mono text-[10.5px] font-bold"
            style={{ color: service.accent }}
          >
            {cap.signalMetric}
          </span>
          <span className="grid h-5 w-5 place-items-center rounded-[4px] bg-[#F1F5F9] p-0.5 shadow-2xs dark:bg-slate-800">
            <TechLogo id={badgeLogo} className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
