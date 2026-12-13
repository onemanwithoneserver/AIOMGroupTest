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
    color: "#0284C7",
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
    icon: "pharmacy",
    color: "#EA580C",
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
    color: "#7C3AED",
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
    color: "#E11D48",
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
                <line
                  x1={centerX}
                  y1={centerY}
                  x2={nx}
                  y2={ny}
                  stroke={isSelected ? dept.color : "#94A3B8"}
                  strokeOpacity={isSelected ? 0.68 : 0.25}
                  strokeWidth={isSelected ? 2.4 : 1.2}
                  strokeDasharray={isSelected ? undefined : "4 4"}
                />
                {isSelected && !reducedMotion && (
                  <motion.circle
                    r={4.5}
                    fill={dept.color}
                    initial={{ cx: nx, cy: ny, opacity: 1 }}
                    animate={{ cx: centerX, cy: centerY, opacity: [0.2, 1, 0.2] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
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
              animate={{ scale: [1, 1.42], opacity: [0.42, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute -inset-4 rounded-full border-2"
              style={{ borderColor: active.color }}
            />
          )}
          <div
            className="relative flex h-[106px] w-[106px] flex-col items-center justify-center rounded-full border-2 border-white/80 bg-[linear-gradient(145deg,#0B1E47_0%,#1D4ED8_100%)] text-white shadow-[0_20px_44px_-12px_rgba(29,78,216,0.55)] dark:border-slate-700"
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
            <div className="mt-1 font-display text-[11px] font-black tracking-[0.06em]">
              MEDISYS™
            </div>
            <div className="text-[9px] font-semibold text-sky-200">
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
                      y: [0, idx % 2 === 0 ? -5 : 5, 0],
                      scale: isSelected ? 1.12 : 1,
                    }
              }
              transition={{
                y: {
                  duration: 3 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: { type: "spring", stiffness: 320, damping: 20 },
              }}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex items-center gap-2 rounded-full border px-3 py-1.5 shadow-md transition-colors ${
                isSelected
                  ? "z-20 border-white/90 text-white shadow-lg"
                  : "z-10 border-[#DCE7F6] bg-white/95 text-[#0F172A] hover:border-[#1D4ED8]/50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
              }`}
              aria-label={`${dept.label} — ${dept.metric}`}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: dept.color }}
                />
              )}
              <span
                className="relative z-10 grid h-7 w-7 place-items-center rounded-full text-white shadow-2xs"
                style={{
                  backgroundColor: isSelected ? "rgba(255,255,255,0.2)" : dept.color,
                }}
              >
                <MedisysIcon name={dept.icon} size={15} />
              </span>
              <span className="relative z-10 font-display text-[11.5px] font-bold">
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
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="liquid-glass-card group flex w-full cursor-pointer flex-col gap-2.5 rounded-2xl px-4 py-3.5 text-left"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: active.color }}
                >
                  <MedisysIcon name={active.icon} size={17} />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-[13.5px] font-extrabold text-[#0F172A] dark:text-white">
                      {active.label}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: active.color }}
                    >
                      {active.metric}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] text-[#475569] dark:text-slate-300">
                    {active.detail}
                  </p>
                </div>
              </div>
              <span style={{ color: active.color }} className="shrink-0">
                <HoverArrow size={15} />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {active.bars.map((b, bIdx) => (
                <div key={b.name}>
                  <div className="mb-1 flex justify-between text-[10px] font-semibold text-[#475569] dark:text-slate-300">
                    <span>{b.name}</span>
                    <span>{b.pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#E2ECF8] dark:bg-slate-800">
                    <motion.div
                      initial={reducedMotion ? false : { width: 0 }}
                      animate={{ width: `${b.pct}%` }}
                      transition={{ duration: 0.5, delay: bIdx * 0.08 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: active.color }}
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
