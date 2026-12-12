import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { ClinicProIcon, type ClinicProIconKey } from "../shared";

interface LiveClinicView {
  id: string;
  label: string;
  shortLabel: string;
  icon: ClinicProIconKey;
  accent: string;
  metricValue: string;
  metricLabel: string;
  delta: string;
  statusTag: string;
  targetSection: string;
  bars: { name: string; pct: number; value: string }[];
  feed: { item: string; state: string; tone: string }[];
}

const LIVE_VIEWS: LiveClinicView[] = [
  {
    id: "gp",
    label: "GP Clinics",
    shortLabel: "GP",
    icon: "doctor",
    accent: "#1D4ED8",
    metricValue: "142",
    metricLabel: "Today's Consultations",
    delta: "+14%",
    statusTag: "Queue Live",
    targetSection: "clinicpro-types",
    bars: [
      { name: "Appointments & Walk-ins", pct: 88, value: "96" },
      { name: "e-Prescriptions Issued", pct: 76, value: "84" },
      { name: "Medical Certs & Referrals", pct: 58, value: "38" },
    ],
    feed: [
      { item: "Token #C-18 · GP Consultation", state: "In Room", tone: "#0F766E" },
      { item: "Lab Request #LR-412 · Linked", state: "Synced", tone: "#1D4ED8" },
    ],
  },
  {
    id: "dental",
    label: "Dental",
    shortLabel: "Dental",
    icon: "dental",
    accent: "#0F766E",
    metricValue: "48",
    metricLabel: "Active Treatment Plans",
    delta: "Odontogram",
    statusTag: "Dental Lab Synced",
    targetSection: "clinicpro-types",
    bars: [
      { name: "Tooth Charting & Scaling", pct: 84, value: "26" },
      { name: "Crown & Bridge Orders", pct: 68, value: "14" },
      { name: "Aligners & Appliances", pct: 54, value: "8" },
    ],
    feed: [
      { item: "Odontogram #14 · Updated", state: "Saved", tone: "#0F766E" },
      { item: "Lab Quote #DL-208 · Crown", state: "Dispatched", tone: "#1D4ED8" },
    ],
  },
  {
    id: "wellness",
    label: "Wellness",
    shortLabel: "Wellness",
    icon: "wellness",
    accent: "#16A34A",
    metricValue: "92%",
    metricLabel: "Programme Adherence",
    delta: "Members",
    statusTag: "Packages Active",
    targetSection: "clinicpro-types",
    bars: [
      { name: "Preventive Care Packages", pct: 90, value: "54" },
      { name: "Therapy Sessions Tracked", pct: 74, value: "41" },
      { name: "Supplements & Retail", pct: 66, value: "33" },
    ],
    feed: [
      { item: "Wellness Plan #W-79 · Session 4/6", state: "Completed", tone: "#16A34A" },
      { item: "Recall Reminder · 12 Patients", state: "Scheduled", tone: "#0F766E" },
    ],
  },
  {
    id: "ai-voice",
    label: "AI & Voice",
    shortLabel: "AI Voice",
    icon: "mic",
    accent: "#1D4ED8",
    metricValue: "3.2x",
    metricLabel: "Faster Draft Notes",
    delta: "Doctor Review",
    statusTag: "Voice-to-Text Ready",
    targetSection: "clinicpro-ai",
    bars: [
      { name: "Dictated Consult Drafts", pct: 92, value: "78" },
      { name: "AI Operations Queries", pct: 81, value: "52" },
      { name: "Follow-up Risk Alerts", pct: 64, value: "19" },
    ],
    feed: [
      { item: "Voice Draft #VN-304 · Awaiting Sign-off", state: "Review", tone: "#1D4ED8" },
      { item: "Attention List · 5 Overdue Recalls", state: "Flagged", tone: "#0F766E" },
    ],
  },
  {
    id: "branches",
    label: "Multi-Branch",
    shortLabel: "Branches",
    icon: "branch",
    accent: "#0F766E",
    metricValue: "12",
    metricLabel: "Connected Branches",
    delta: "Central View",
    statusTag: "Group Synced",
    targetSection: "clinicpro-multibranch",
    bars: [
      { name: "KL Central Hub", pct: 94, value: "RM 48K" },
      { name: "Bangsar Dental Suite", pct: 79, value: "RM 36K" },
      { name: "Subang Wellness", pct: 71, value: "RM 29K" },
    ],
    feed: [
      { item: "Stock Transfer · GRN Verified", state: "Synced", tone: "#0F766E" },
      { item: "PDPA Audit Trail · All Branches", state: "Active", tone: "#1D4ED8" },
    ],
  },
];

export default function ClinicProHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = LIVE_VIEWS[activeIdx];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LIVE_VIEWS.length);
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

      <div className="relative overflow-hidden rounded-[24px] border border-[#D4E2F4] bg-white/95 p-4 shadow-[0_30px_70px_-24px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:p-5 dark:border-slate-700/80 dark:bg-slate-900/92">
        <div className="flex items-center justify-between gap-3 border-b border-[#E6EEF8] pb-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span
              className="grid h-8 w-8 place-items-center rounded-xl text-white shadow-sm transition-colors duration-300"
              style={{ backgroundColor: active.accent }}
            >
              <ClinicProIcon name="hospital" size={18} />
            </span>
            <div>
              <div className="font-display text-[14px] font-extrabold leading-none text-[#0F172A] dark:text-white">
                ClinicPro Live Core
              </div>
              <div className="mt-0.5 text-[10.5px] font-medium text-[#64748B] dark:text-slate-400">
                Smarter Clinics · Healthier Tomorrow
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1" aria-hidden="true">
            {[10, 18, 13, 22, 15, 20, 12].map((h, i) => (
              <motion.span
                key={i}
                animate={
                  reducedMotion
                    ? undefined
                    : { scaleY: [0.65, 1.15, 0.75] }
                }
                transition={{
                  duration: 1.4,
                  delay: i * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ height: h, backgroundColor: active.accent }}
                className="w-1 rounded-full opacity-80"
              />
            ))}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Live ClinicPro views"
          className="mt-3.5 flex flex-wrap gap-1.5"
        >
          {LIVE_VIEWS.map((view, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={view.id}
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
                    layoutId="clinicProHeroActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ backgroundColor: view.accent }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <ClinicProIcon name={view.icon} size={14} />
                  <span>{compact ? view.shortLabel : view.label}</span>
                </span>
              </button>
            );
          })}
        </div>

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
              <div className="grid grid-cols-12 gap-3">
                <div
                  className="col-span-5 flex flex-col justify-between rounded-2xl p-4 text-white shadow-md"
                  style={{
                    background: `linear-gradient(135deg, #0B1E47 0%, ${active.accent} 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15 text-white">
                      <ClinicProIcon name={active.icon} size={18} />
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

                <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-[#E2ECF8] bg-[#F8FBFF] p-4 dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#0F172A] dark:text-white">
                    <span>{active.label} Metrics</span>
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

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6EEF8] pt-3 dark:border-slate-800">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#475569] dark:text-slate-300">
            <span className="grid h-5 w-5 place-items-center rounded-md bg-[#0F766E] text-white">
              <ClinicProIcon name="ai" size={13} />
            </span>
            <span>AI-First · Doctors Always in Control</span>
          </div>
          <div className="flex items-center gap-1">
            {LIVE_VIEWS.map((m, idx) => (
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

      {!compact && (
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-4 -left-3 z-30 flex items-center gap-2.5 rounded-2xl border border-[#DCE7F6] bg-white/95 px-3.5 py-2 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.22)] backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#16A34A] text-white">
            <ClinicProIcon name="branch" size={16} />
          </span>
          <div className="text-left">
            <div className="font-display text-[11px] font-extrabold leading-tight text-[#0F172A] dark:text-white">
              Single Clinic to Group
            </div>
            <div className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
              GP · Dental · Wellness · Multi-Branch
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
