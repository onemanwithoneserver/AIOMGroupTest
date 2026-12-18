import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { MedisysIcon, type MedisysIconKey } from "../shared";

interface OrbitalDepartment {
  id: string;
  label: string;
  short: string;
  icon: MedisysIconKey;
  color: string;
  metric: string;
  detail: string;
  targetSection: string;
  // Coordinates around a 400x320 orbital SVG center (200, 160)
  angleDeg: number;
  bars: { name: string; pct: number }[];
}

const DEPARTMENTS: OrbitalDepartment[] = [
  {
    id: "opd",
    label: "OPD & Queue Engine",
    short: "OPD",
    icon: "doctor",
    color: "#1D4ED8",
    metric: "248 Visits Today · +12%",
    detail: "Live token triage, vitals capture & consultation routing.",
    targetSection: "medisys-journey",
    angleDeg: -90,
    bars: [
      { name: "General Med", pct: 86 },
      { name: "Cardiology", pct: 72 },
    ],
  },
  {
    id: "ipd",
    label: "Inpatient Wards & MAR",
    short: "Wards",
    icon: "bed",
    color: "#0F766E",
    metric: "86% Bed Sync · 14 Free",
    detail: "Bed-side medication charting & nursing handovers.",
    targetSection: "medisys-workflows",
    angleDeg: -30,
    bars: [
      { name: "ICU Beds", pct: 91 },
      { name: "Surgical", pct: 78 },
    ],
  },
  {
    id: "lab",
    label: "Lab & PACS Imaging",
    short: "Lab",
    icon: "lab",
    color: "#0369A1",
    metric: "320 Samples · 98% TAT",
    detail: "Bidirectional analyzer links & instant EMR sign-off.",
    targetSection: "medisys-workflows",
    angleDeg: 30,
    bars: [
      { name: "Biochemistry", pct: 92 },
      { name: "Radiology", pct: 68 },
    ],
  },
  {
    id: "pharmacy",
    label: "Pharmacy & Dispensary",
    short: "Rx",
    icon: "pill",
    color: "#C2410C",
    metric: "156 e-Rx · Zero Error",
    detail: "Batch-tracked stock deduction & interaction alerts.",
    targetSection: "medisys-workflows",
    angleDeg: 90,
    bars: [
      { name: "OPD Rx", pct: 84 },
      { name: "IPD MAR", pct: 69 },
    ],
  },
  {
    id: "lata",
    label: "LATA Claims & Billing",
    short: "LATA",
    icon: "shield",
    color: "#6D28D9",
    metric: "96.4% Clean Claims",
    detail: "Embedded cashless pre-authorization & order-to-bill ledger.",
    targetSection: "medisys-extensions",
    angleDeg: 150,
    bars: [
      { name: "Pre-Auth", pct: 95 },
      { name: "Settled", pct: 82 },
    ],
  },
  {
    id: "ot",
    label: "OT & Emergency Care",
    short: "OT/ER",
    icon: "ot",
    color: "#BE123C",
    metric: "Live Theatre Sync",
    detail: "Pre-op checklists, anesthesia capture & ICU handover.",
    targetSection: "medisys-workflows",
    angleDeg: 210,
    bars: [
      { name: "OT Suites", pct: 76 },
      { name: "Triage", pct: 88 },
    ],
  },
];

export default function MedisysHeroVisual({ compact = false }: { compact?: boolean }) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = DEPARTMENTS[activeIdx];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DEPARTMENTS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  const radius = compact ? 106 : 126;
  const stageH = compact ? 290 : 340;
  const centerX = 200;
  const centerY = compact ? 145 : 170;

  return (
    <div
      className="relative mx-auto flex w-full max-w-[540px] flex-col items-center select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Orbital Telemetry Constellation Canvas */}
      <div
        className="relative w-full max-w-[430px]"
        style={{ height: stageH }}
      >
        <svg
          viewBox={`0 0 400 ${stageH}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Outer dashed orbital path */}
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.14}
            strokeWidth={1.5}
            strokeDasharray="6 6"
            className="text-[#1D4ED8] dark:text-sky-400"
          />
          <circle
            cx={centerX}
            cy={centerY}
            r={radius * 0.62}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.12}
            strokeWidth={1}
            className="text-[#0F766E] dark:text-teal-400"
          />

          {/* Radial Spokes + Active Traveling Data Pulse */}
          {DEPARTMENTS.map((dept, idx) => {
            const rad = (dept.angleDeg * Math.PI) / 180;
            const nx = centerX + Math.cos(rad) * radius;
            const ny = centerY + Math.sin(rad) * radius;
            const isSelected = idx === activeIdx;

            return (
              <g key={dept.id}>
                <motion.line
                  x1={centerX}
                  y1={centerY}
                  x2={nx}
                  y2={ny}
                  animate={{
                    stroke: isSelected ? dept.color : "#94A3B8",
                    strokeOpacity: isSelected ? 0.78 : 0.28,
                    strokeWidth: isSelected ? 2.4 : 1.2,
                  }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  strokeDasharray={isSelected ? undefined : "4 4"}
                />
                {isSelected && !reducedMotion && (
                  <>
                    <motion.circle
                      r={7.5}
                      fill={dept.color}
                      initial={{ cx: nx, cy: ny, opacity: 0 }}
                      animate={{ cx: centerX, cy: centerY, opacity: [0, 0.26, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    <motion.circle
                      r={4}
                      fill={dept.color}
                      initial={{ cx: nx, cy: ny, opacity: 0.4 }}
                      animate={{ cx: centerX, cy: centerY, opacity: [0.35, 1, 0.35] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Central Hospital Heartbeat Core */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: "50%", top: "50%" }}
        >
          {!reducedMotion && (
            <motion.div
              animate={{ scale: [1, 1.48], opacity: [0.38, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute -inset-4 rounded-full border-2"
              style={{ borderColor: active.color }}
            />
          )}
          <div
            className="relative flex h-[106px] w-[106px] flex-col items-center justify-center rounded-full border-2 border-white/90 bg-[linear-gradient(145deg,#0B1E47_0%,#1D4ED8_100%)] text-white shadow-[0_20px_44px_-12px_rgba(29,78,216,0.55)] dark:border-slate-700"
          >
            <svg
              viewBox="0 0 88 22"
              className="h-5 w-[72px] overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d="M2,11 L20,11 L26,4 L31,19 L37,7 L42,11 L56,11 L61,6 L66,16 L71,11 L86,11"
                fill="none"
                stroke="#5EEAD4"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={
                  reducedMotion
                    ? undefined
                    : { pathLength: [0.2, 1, 1], opacity: [0.5, 1, 0.65] }
                }
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
            <div className="mt-1 font-display text-[11px] font-bold tracking-[0.06em]">
              MEDISYS™
            </div>
            <div className="text-[9px] font-semibold text-sky-100">
              Single EMR Core
            </div>
          </div>
        </div>

        {/* 6 Interactive Floating Clinical Satellites */}
        {DEPARTMENTS.map((dept, idx) => {
          const rad = (dept.angleDeg * Math.PI) / 180;
          const leftPct = 50 + (Math.cos(rad) * radius) / 4;
          const topPct = 50 + (Math.sin(rad) * radius) / (stageH / 100);
          const isSelected = idx === activeIdx;

          return (
            <motion.button
              key={dept.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => {
                setActiveIdx(idx);
                scrollToSection(dept.targetSection);
              }}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      y: [0, idx % 2 === 0 ? -4.5 : 4.5, 0],
                      scale: isSelected ? 1.1 : 1,
                    }
              }
              transition={{
                y: {
                  duration: 3.4 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: { type: "spring", stiffness: 280, damping: 24 },
              }}
              whileHover={reducedMotion ? undefined : { scale: isSelected ? 1.12 : 1.05 }}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 transition-colors duration-300 ${
                isSelected
                  ? "z-20 border-white/90 text-white shadow-[0_14px_28px_-8px_rgba(15,23,42,0.35)]"
                  : "z-10 border-[#CBD5E1]/90 bg-white/98 text-[#0F172A] shadow-[0_6px_18px_-6px_rgba(15,23,42,0.14)] hover:border-[#1D4ED8]/50 dark:border-slate-700/90 dark:bg-slate-900/95 dark:text-white dark:shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)]"
              }`}
              aria-label={`${dept.label} — ${dept.metric}`}
            >
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ opacity: isSelected ? 1 : 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${dept.color} 0%, ${dept.color}E0 100%)`,
                  boxShadow: `0 10px 24px -6px ${dept.color}70, inset 0 1px 1px rgba(255,255,255,0.35)`,
                }}
              />
              <span
                className="relative z-10 grid h-7 w-7 place-items-center rounded-full transition-all duration-300"
                style={
                  isSelected
                    ? {
                        backgroundColor: "#FFFFFF",
                        color: dept.color,
                        boxShadow: "0 2px 6px rgba(15,23,42,0.18), inset 0 -1px 2px rgba(15,23,42,0.08)",
                      }
                    : {
                        background: `linear-gradient(145deg, ${dept.color} 0%, ${dept.color}E0 100%)`,
                        color: "#FFFFFF",
                        boxShadow: `0 3px 8px -2px ${dept.color}55, inset 0 1.5px 1px rgba(255,255,255,0.42), inset 0 -1.5px 3px rgba(0,0,0,0.18)`,
                      }
                }
              >
                <MedisysIcon name={dept.icon} size={15} />
              </span>
              <span className="relative z-10 font-display text-[11.5px] font-bold tracking-[0.01em]">
                {dept.short}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Live Animated Telemetry Readout Strip */}
      <div className="mt-2 w-full max-w-[460px]">
        <AnimatePresence mode="wait">
          <motion.button
            key={active.id}
            type="button"
            onClick={() => scrollToSection(active.targetSection)}
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="group flex w-full cursor-pointer flex-col gap-3 rounded-[14px] border bg-white/95 px-4.5 py-4 text-left shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] backdrop-blur-md transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:bg-slate-900/95 dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
            style={{
              borderColor: `${active.color}38`,
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-white"
                  style={{
                    background: `linear-gradient(145deg, ${active.color} 0%, ${active.color}E0 100%)`,
                    boxShadow: `0 6px 14px -4px ${active.color}58, inset 0 1.5px 1px rgba(255,255,255,0.45), inset 0 -2px 4px rgba(0,0,0,0.2)`,
                  }}
                >
                  <MedisysIcon name={active.icon} size={18} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[13.5px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-white">
                      {active.label}
                    </span>
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold leading-tight tracking-[0.02em] text-white shadow-2xs"
                      style={{ backgroundColor: active.color }}
                    >
                      {active.metric}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11.5px] font-medium leading-snug text-[#334155] dark:text-slate-200">
                    {active.detail}
                  </p>
                </div>
              </div>
              <span style={{ color: active.color }} className="shrink-0">
                <HoverArrow size={15} />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-2.5 dark:border-slate-800">
              {active.bars.map((b, bIdx) => (
                <div key={b.name}>
                  <div className="mb-1.5 flex items-center justify-between text-[10.5px]">
                    <span className="font-semibold text-[#334155] dark:text-slate-200">
                      {b.name}
                    </span>
                    <span className="font-mono font-bold tabular-nums text-[#0F172A] dark:text-white">
                      {b.pct}%
                    </span>
                  </div>
                  <div className="h-[7px] overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-slate-800">
                    <motion.div
                      initial={reducedMotion ? false : { width: 0 }}
                      animate={{ width: `${b.pct}%` }}
                      transition={{
                        duration: 0.65,
                        delay: bIdx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${active.color} 0%, ${active.color}D4 100%)`,
                        boxShadow: `0 0 8px ${active.color}38`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.button>
        </AnimatePresence>
      </div>
    </div>
  );
}
