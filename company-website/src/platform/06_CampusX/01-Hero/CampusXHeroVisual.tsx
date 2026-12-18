import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { CampusXIcon, type CampusXIconKey } from "../shared";

interface LifecycleSatellite {
  id: string;
  label: string;
  short: string;
  metric: string;
  detail: string;
  icon: CampusXIconKey;
  color: string;
  angleDeg: number;
  targetSection: string;
  bars: { name: string; pct: number }[];
}

const SATELLITES: LifecycleSatellite[] = [
  {
    id: "admissions",
    label: "Admission & Enrolment",
    short: "Admissions",
    metric: "Merit & Seats Synced",
    detail: "Enquiries, online applications, document verification, and seat allocation.",
    icon: "admission",
    color: "#1D4ED8",
    angleDeg: -90,
    targetSection: "campusx-lifecycle",
    bars: [
      { name: "Online Applications", pct: 96 },
      { name: "Verified Enrolments", pct: 92 },
    ],
  },
  {
    id: "sis",
    label: "Student Information",
    short: "Student SIS",
    metric: "Unified Record",
    detail: "Centralised profiles, family records, documents, and lifecycle status.",
    icon: "student",
    color: "#0F766E",
    angleDeg: -30,
    targetSection: "campusx-lifecycle",
    bars: [
      { name: "Digital Records", pct: 99 },
      { name: "Profile Completeness", pct: 94 },
    ],
  },
  {
    id: "academics",
    label: "Academic Management",
    short: "Academics",
    metric: "Timetable & Syllabus",
    detail: "Courses, curriculum, faculty allocation, semesters, and live attendance.",
    icon: "academics",
    color: "#0369A1",
    angleDeg: 30,
    targetSection: "campusx-lifecycle",
    bars: [
      { name: "Timetable Coverage", pct: 98 },
      { name: "Attendance Tracked", pct: 95 },
    ],
  },
  {
    id: "assessment",
    label: "Learning & Assessment",
    short: "Exams",
    metric: "Hall Tickets & GPA",
    detail: "Assignments, exam scheduling, grading, transcripts, and promotion.",
    icon: "assessment",
    color: "#C2410C",
    angleDeg: 90,
    targetSection: "campusx-lifecycle",
    bars: [
      { name: "Exam Readiness", pct: 97 },
      { name: "Transcript Accuracy", pct: 100 },
    ],
  },
  {
    id: "placements",
    label: "Placement & Career",
    short: "Placements",
    metric: "Campus Drives Live",
    detail: "Recruiter portals, internships, interview pipelines, and career tracking.",
    icon: "placement",
    color: "#6D28D9",
    angleDeg: 150,
    targetSection: "campusx-lifecycle",
    bars: [
      { name: "Recruiter Drives", pct: 91 },
      { name: "Placement Tracking", pct: 89 },
    ],
  },
  {
    id: "alumni",
    label: "Graduation & Alumni",
    short: "Alumni",
    metric: "Degree & Network",
    detail: "Graduation clearance, convocation, digital degrees, and alumni engagement.",
    icon: "alumni",
    color: "#BE123C",
    angleDeg: 210,
    targetSection: "campusx-lifecycle",
    bars: [
      { name: "Clearance Workflows", pct: 95 },
      { name: "Alumni Engagement", pct: 88 },
    ],
  },
];

export default function CampusXHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SATELLITES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused]);

  const active = SATELLITES[activeIdx];
  const radius = compact ? 108 : 134;
  const stageH = compact ? 276 : 332;

  function scrollToSection(sectionId: string) {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto flex w-full max-w-[540px] flex-col items-center select-none"
    >
      <div
        className="relative w-full"
        style={{ height: stageH }}
        role="region"
        aria-label="Campus-X 6-stage connected student lifecycle"
      >
        <svg
          viewBox={`0 0 400 ${stageH}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx="200"
            cy={stageH / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-slate-300/75 dark:text-slate-700/70"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <circle
            cx="200"
            cy={stageH / 2}
            r={radius * 0.62}
            fill="none"
            stroke="currentColor"
            className="text-slate-200/80 dark:text-slate-800/80"
            strokeWidth="1"
          />

          {SATELLITES.map((sat, idx) => {
            const rad = (sat.angleDeg * Math.PI) / 180;
            const x = 200 + Math.cos(rad) * radius;
            const y = stageH / 2 + Math.sin(rad) * radius;
            const isSelected = idx === activeIdx;
            return (
              <g key={sat.id}>
                <line
                  x1="200"
                  y1={stageH / 2}
                  x2={x}
                  y2={y}
                  stroke={isSelected ? sat.color : "currentColor"}
                  className={isSelected ? "" : "text-slate-300/65 dark:text-slate-700/65"}
                  strokeWidth={isSelected ? 2.2 : 1.1}
                  strokeDasharray={isSelected ? undefined : "3 5"}
                  style={{ transition: "stroke 320ms ease, stroke-width 320ms ease" }}
                />
                {isSelected && !reducedMotion && (
                  <motion.circle
                    key={`cx-pulse-${sat.id}`}
                    r="3.8"
                    fill={sat.color}
                    initial={{ cx: 200, cy: stageH / 2, opacity: 0.95 }}
                    animate={{ cx: [200, x], cy: [stageH / 2, y], opacity: [0.95, 0.25] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Central Academic Core */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: "50%", top: "50%" }}
        >
          {!reducedMotion && (
            <motion.div
              animate={{ scale: [1, 1.45], opacity: [0.38, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute -inset-4 rounded-full border-2"
              style={{ borderColor: active.color }}
            />
          )}
          <div className="relative flex h-[106px] w-[106px] flex-col items-center justify-center rounded-full border-2 border-white/90 bg-[linear-gradient(145deg,#0B1E47_0%,#1D4ED8_58%,#0F766E_100%)] text-white shadow-[0_20px_44px_-12px_rgba(29,78,216,0.55)] dark:border-slate-700">
            <CampusXIcon name="school" size={24} className="text-[#5EEAD4]" />
            <div className="mt-1 font-display text-[11.5px] font-bold tracking-[0.04em]">
              Campus-X
            </div>
            <div className="text-[8.5px] font-semibold text-sky-100">
              Unified Campus Core
            </div>
          </div>
        </div>

        {/* 6 Interactive Satellite Pills */}
        {SATELLITES.map((sat, idx) => {
          const rad = (sat.angleDeg * Math.PI) / 180;
          const leftPct = 50 + (Math.cos(rad) * radius) / 4;
          const topPct = 50 + (Math.sin(rad) * radius) / (stageH / 100);
          const isSelected = idx === activeIdx;

          return (
            <motion.button
              key={sat.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => {
                setActiveIdx(idx);
                scrollToSection(sat.targetSection);
              }}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      y: [0, idx % 2 === 0 ? -4 : 4, 0],
                      scale: isSelected ? 1.08 : 1,
                    }
              }
              transition={{
                y: { duration: 3.5 + idx * 0.3, repeat: Infinity, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 280, damping: 24 },
              }}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 transition-colors duration-300 ${
                isSelected
                  ? "z-20 border-white/90 text-white shadow-[0_14px_28px_-8px_rgba(15,23,42,0.35)]"
                  : "z-10 border-[#CBD5E1]/90 bg-white/98 text-[#0F172A] shadow-[0_6px_18px_-6px_rgba(15,23,42,0.14)] hover:border-[#1D4ED8]/50 dark:border-slate-700/90 dark:bg-slate-900/95 dark:text-white"
              }`}
              aria-label={`${sat.label} — ${sat.metric}`}
            >
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ opacity: isSelected ? 1 : 0 }}
                transition={{ duration: 0.28 }}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${sat.color} 0%, ${sat.color}E0 100%)`,
                }}
              />
              <span
                className="relative z-10 grid h-7 w-7 place-items-center rounded-full"
                style={
                  isSelected
                    ? { backgroundColor: "#FFFFFF", color: sat.color }
                    : { backgroundColor: sat.color, color: "#FFFFFF" }
                }
              >
                <CampusXIcon name={sat.icon} size={15} />
              </span>
              <span className="relative z-10 font-display text-[11.5px] font-bold">
                {sat.short}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Live Telemetry Readout Card */}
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
            className="group flex w-full cursor-pointer flex-col gap-3 rounded-[14px] border bg-white/95 px-4.5 py-4 text-left shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] backdrop-blur-md transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:bg-slate-900/95"
            style={{ borderColor: `${active.color}38` }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-white"
                  style={{
                    background: `linear-gradient(145deg, ${active.color} 0%, ${active.color}E0 100%)`,
                  }}
                >
                  <CampusXIcon name={active.icon} size={18} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                      {active.label}
                    </span>
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: active.color }}
                    >
                      {active.metric}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11.5px] font-medium text-[#334155] dark:text-slate-200">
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
                      transition={{ duration: 0.65, delay: bIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${active.color}, ${active.color}D4)` }}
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
