import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon, type MedisysIconKey } from "../shared";

interface LiveModuleView {
  id: string;
  label: string;
  shortLabel: string;
  icon: MedisysIconKey;
  accent: string;
  metricValue: string;
  metricLabel: string;
  delta: string;
  statusTag: string;
  targetSection: string;
  bars: { name: string; pct: number; value: string }[];
  feed: { item: string; state: string; tone: string }[];
}

const LIVE_MODULES: LiveModuleView[] = [
  {
    id: "opd",
    label: "OPD & Queue",
    shortLabel: "OPD",
    icon: "doctor",
    accent: "#1D4ED8",
    metricValue: "248",
    metricLabel: "Today's OPD Visits",
    delta: "+12%",
    statusTag: "Live Queue Active",
    targetSection: "medisys-journey",
    bars: [
      { name: "General Medicine", pct: 86, value: "74" },
      { name: "Cardiology", pct: 72, value: "58" },
      { name: "Paediatrics", pct: 64, value: "49" },
    ],
    feed: [
      { item: "Token #A-42 · Consultation", state: "In Room", tone: "#0D9488" },
      { item: "Token #A-43 · Vitals Captured", state: "Ready", tone: "#1D4ED8" },
    ],
  },
  {
    id: "ipd",
    label: "Inpatient Wards",
    shortLabel: "IPD",
    icon: "bed",
    accent: "#0F766E",
    metricValue: "86%",
    metricLabel: "Bed Occupancy",
    delta: "14 Free",
    statusTag: "Ward Sync Live",
    targetSection: "medisys-workflows",
    bars: [
      { name: "ICU / Critical Care", pct: 91, value: "22/24" },
      { name: "Surgical Ward", pct: 78, value: "31/40" },
      { name: "Maternity Suite", pct: 68, value: "17/25" },
    ],
    feed: [
      { item: "Ward 4B · MAR Round Complete", state: "Synced", tone: "#0F766E" },
      { item: "Discharge #IP-209 · Summary", state: "Cleared", tone: "#1D4ED8" },
    ],
  },
  {
    id: "lab",
    label: "Lab & Diagnostics",
    shortLabel: "Lab",
    icon: "lab",
    accent: "#0284C7",
    metricValue: "320",
    metricLabel: "Samples Processed",
    delta: "98% TAT",
    statusTag: "Analyzer Online",
    targetSection: "medisys-workflows",
    bars: [
      { name: "Biochemistry", pct: 92, value: "148" },
      { name: "Haematology", pct: 80, value: "104" },
      { name: "Radiology / PACS", pct: 62, value: "68" },
    ],
    feed: [
      { item: "Barcode #LB-8841 · Verified", state: "Sent to EMR", tone: "#0284C7" },
      { item: "ECG Study #RD-192 · Reviewed", state: "Signed", tone: "#0F766E" },
    ],
  },
  {
    id: "pharmacy",
    label: "Pharmacy & Stock",
    shortLabel: "Pharmacy",
    icon: "pill",
    accent: "#EA6B1F",
    metricValue: "156",
    metricLabel: "Rx Dispensed",
    delta: "Zero Error",
    statusTag: "Batch Tracked",
    targetSection: "medisys-workflows",
    bars: [
      { name: "OPD Dispensary", pct: 84, value: "94" },
      { name: "IPD Satellite", pct: 68, value: "42" },
      { name: "OT & Emergency", pct: 52, value: "20" },
    ],
    feed: [
      { item: "e-Rx #RX-510 · Interaction OK", state: "Dispensed", tone: "#EA6B1F" },
      { item: "Central Store · Reorder Alert", state: "PO Ready", tone: "#1D4ED8" },
    ],
  },
  {
    id: "lata",
    label: "LATA Insurance",
    shortLabel: "LATA",
    icon: "shield",
    accent: "#7C3AED",
    metricValue: "96.4%",
    metricLabel: "Clean Claim Rate",
    delta: "Cashless",
    statusTag: "Payer Connected",
    targetSection: "medisys-extensions",
    bars: [
      { name: "Eligibility Verified", pct: 96, value: "64" },
      { name: "Pre-Auth Approved", pct: 88, value: "41" },
      { name: "Claims Settled", pct: 79, value: "36" },
    ],
    feed: [
      { item: "Claim #LT-314 · Pre-Auth", state: "Approved", tone: "#0F766E" },
      { item: "TPA Desk · Policy Context", state: "Verified", tone: "#7C3AED" },
    ],
  },
];

export default function MedisysHeroVisual({ compact = false }: { compact?: boolean }) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = LIVE_MODULES[activeIdx];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LIVE_MODULES.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToModule(sectionId: string) {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[590px] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Floating Top-Right Live Pulse Pill */}
      {!compact && (
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-5 right-3 z-30 flex items-center gap-2 rounded-full border border-[#DCE7F6] bg-white/95 px-3.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.22)] backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
        >
          <span className="relative flex h-2.5 w-2.5">
            {!reducedMotion && (
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: active.accent }}
              />
            )}
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: active.accent }}
            />
          </span>
          <span className="font-display text-[11px] font-bold text-[#0F172A] dark:text-white">
            {active.statusTag}
          </span>
        </motion.div>
      )}

      {/* Main Animated Command Card */}
      <div className="relative overflow-hidden rounded-[24px] border border-[#D4E2F4] bg-white/95 p-4 shadow-[0_30px_70px_-24px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:p-5 dark:border-slate-700/80 dark:bg-slate-900/92">
        {/* Top Window Chrome + Animated ECG Heartbeat Line */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6EEF8] pb-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span
              className="grid h-8 w-8 place-items-center rounded-xl text-white shadow-sm transition-colors duration-300"
              style={{ backgroundColor: active.accent }}
            >
              <MedisysIcon name="hospital" size={18} />
            </span>
            <div>
              <div className="font-display text-[14px] font-extrabold leading-none text-[#0F172A] dark:text-white">
                MEDISYS™ Live Core
              </div>
              <div className="mt-0.5 text-[10.5px] font-medium text-[#64748B] dark:text-slate-400">
                Unified Hospital Operating System
              </div>
            </div>
          </div>

          {/* Animated Pulse Line SVG */}
          <svg
            viewBox="0 0 110 26"
            className="h-6 w-[100px] shrink-0 overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M2,14 L24,14 L32,14 L37,5 L43,23 L49,9 L54,14 L76,14 L82,8 L87,19 L92,14 L108,14"
              fill="none"
              stroke={active.accent}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? false : { pathLength: 0.25, opacity: 0.6 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: [0.2, 1, 1], opacity: [0.5, 1, 0.85] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {/* Interactive Module Selector Pills */}
        <div
          role="tablist"
          aria-label="Live MEDISYS modules"
          className="mt-3.5 flex flex-wrap gap-1.5"
        >
          {LIVE_MODULES.map((mod, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors ${
                  isSelected
                    ? "text-white"
                    : "border border-[#DCE7F6] bg-[#F6FAFF] text-[#334155] hover:border-[#94A3B8] hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="medisysHeroActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ backgroundColor: mod.accent }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <MedisysIcon name={mod.icon} size={14} />
                  <span>{compact ? mod.shortLabel : mod.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Module Live Canvas */}
        <div className="mt-4 min-h-[246px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="space-y-3.5"
            >
              {/* Highlight Metric + Sparkline Row */}
              <div className="grid grid-cols-12 gap-3">
                <div
                  className="col-span-5 flex flex-col justify-between rounded-2xl p-4 text-white shadow-md"
                  style={{
                    background: `linear-gradient(135deg, #0B1E47 0%, ${active.accent} 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15">
                      <MedisysIcon name={active.icon} size={18} />
                    </span>
                    <span className="rounded-full bg-white/18 px-2 py-0.5 text-[10px] font-extrabold text-white">
                      {active.delta}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="font-display text-[30px] font-black leading-none tracking-tight">
                      {active.metricValue}
                    </div>
                    <div className="mt-1 text-[11px] font-medium text-white/85">
                      {active.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Department Utilization Animated Bars */}
                <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-[#E2ECF8] bg-[#F8FBFF] p-4 dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#0F172A] dark:text-white">
                    <span>{active.label} Activity</span>
                    <button
                      type="button"
                      onClick={() => scrollToModule(active.targetSection)}
                      className="cursor-pointer text-[10.5px] font-bold hover:underline"
                      style={{ color: active.accent }}
                    >
                      Inspect →
                    </button>
                  </div>

                  <div className="mt-2.5 space-y-2.5">
                    {active.bars.map((bar, barIdx) => (
                      <div key={bar.name}>
                        <div className="mb-1 flex items-center justify-between text-[10.5px]">
                          <span className="font-semibold text-[#334155] dark:text-slate-300">
                            {bar.name}
                          </span>
                          <span className="font-display font-extrabold text-[#0F172A] dark:text-white">
                            {bar.value}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#E2ECF8] dark:bg-slate-700">
                          <motion.div
                            initial={reducedMotion ? false : { width: 0 }}
                            animate={{ width: `${bar.pct}%` }}
                            transition={{
                              duration: 0.65,
                              delay: barIdx * 0.08,
                              ease: "easeOut",
                            }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: active.accent }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Real-Time Event Feed */}
              <div className="space-y-2">
                {active.feed.map((f, fIdx) => (
                  <motion.div
                    key={f.item}
                    initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.12 + fIdx * 0.08 }}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#E5EEF9] bg-white px-3.5 py-2.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: f.tone }}
                      />
                      <span className="truncate text-[12px] font-semibold text-[#0F172A] dark:text-slate-100">
                        {f.item}
                      </span>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: f.tone }}
                    >
                      {f.state}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Indicator Bar */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6EEF8] pt-3 dark:border-slate-800">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#475569] dark:text-slate-300">
            <span className="grid h-5 w-5 place-items-center rounded-md bg-[#0F766E] text-white">
              <MedisysIcon name="storage" size={13} />
            </span>
            <span>Single Patient Record · Real-Time Sync</span>
          </div>
          <div className="flex items-center gap-1">
            {LIVE_MODULES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                aria-label={`View ${m.label}`}
                onClick={() => setActiveIdx(idx)}
                className="h-1.5 cursor-pointer rounded-full transition-all"
                style={{
                  width: idx === activeIdx ? 20 : 6,
                  backgroundColor:
                    idx === activeIdx ? active.accent : "#CBD5E1",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Bottom-Left Connected Products Chip */}
      {!compact && (
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-4 -left-3 z-30 flex items-center gap-2.5 rounded-2xl border border-[#DCE7F6] bg-white/95 px-3.5 py-2 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.22)] backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#0F766E] text-white">
            <MedisysIcon name="hub" size={16} />
          </span>
          <div className="text-left">
            <div className="font-display text-[11px] font-extrabold leading-tight text-[#0F172A] dark:text-white">
              PulseNeX Ecosystem
            </div>
            <div className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
              ClinicPro · MEDISYS · LATA · EasyDoc
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
