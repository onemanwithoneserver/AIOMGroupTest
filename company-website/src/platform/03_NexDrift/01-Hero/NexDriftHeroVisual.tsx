import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { NexDriftIcon, type NexDriftIconKey } from "../shared";

interface ConsoleTabView {
  id: string;
  label: string;
  shortLabel: string;
  icon: NexDriftIconKey;
  accent: string;
  statusTag: string;
  targetSection: string;
  metricValue: string;
  metricLabel: string;
  delta: string;
  rows: { key: string; value: string; badge: string; tone: string }[];
  footerNote: string;
}

const CONSOLE_VIEWS: ConsoleTabView[] = [
  {
    id: "golden-state",
    label: "Golden State Diff",
    shortLabel: "Diff",
    icon: "fingerprint",
    accent: "#1D4ED8",
    statusTag: "Signed Baseline Active",
    targetSection: "nexdrift-goldenstate",
    metricValue: "3",
    metricLabel: "Unauthorized Deviations",
    delta: "1 Authorized",
    rows: [
      { key: "PermitRootLogin", value: "no → yes", badge: "Unauthorized", tone: "#E11D48" },
      { key: "ssh port 22", value: "10.0.0.0/8 → 0.0.0.0/0", badge: "Unauthorized", tone: "#E11D48" },
      { key: "openssl", value: "3.0.13 → 3.0.15", badge: "CHG-1042 OK", tone: "#0F766E" },
    ],
    footerNote: "Fix proposed · Awaiting approval with rollback",
  },
  {
    id: "inventory",
    label: "Living Inventory",
    shortLabel: "Assets",
    icon: "server",
    accent: "#0F766E",
    statusTag: "39 Read-Only Collectors",
    targetSection: "nexdrift-goldenstate",
    metricValue: "65",
    metricLabel: "Managed & Discovered Assets",
    delta: "55 Online",
    rows: [
      { key: "alb-payments-public", value: "Production · Tier 1", badge: "Approved", tone: "#0F766E" },
      { key: "10.10.1.25", value: "Discovered host · Shadow IP", badge: "Flagged", tone: "#D97706" },
      { key: "db-core-pg01", value: "PostgreSQL · RHEL 9", badge: "Verified", tone: "#1D4ED8" },
    ],
    footerNote: "Linux · Windows Server · IBM i · Cloud · Network",
  },
  {
    id: "predictions",
    label: "Predictive AI",
    shortLabel: "Forecast",
    icon: "trending",
    accent: "#0284C7",
    statusTag: "14-Day Drift Forecast",
    targetSection: "nexdrift-goldenstate",
    metricValue: "12",
    metricLabel: "Active Predictions",
    delta: "Explainable AI",
    rows: [
      { key: "Off-hours config burst", value: "Actor anomaly on prod-web02", badge: "High", tone: "#E11D48" },
      { key: "TLS certificate expiry", value: "1 cert impacting 2 services", badge: "14d Window", tone: "#D97706" },
      { key: "AI governance policy", value: "Explains findings; never acts alone", badge: "Guarded", tone: "#0F766E" },
    ],
    footerNote: "Statistical baselines + plain-language explanations",
  },
  {
    id: "security",
    label: "Findings Queue",
    shortLabel: "Security",
    icon: "shield",
    accent: "#1D4ED8",
    statusTag: "One Lifecycle Queue",
    targetSection: "nexdrift-security",
    metricValue: "220",
    metricLabel: "Unified Security Findings",
    delta: "CIS + CVEs",
    rows: [
      { key: "AWS CloudTrail check", value: "demo-web01 · Posture", badge: "Critical", tone: "#E11D48" },
      { key: "OpenSSH CVE import", value: "Tenable feed · Patch check", badge: "High", tone: "#D97706" },
      { key: "CIS Benchmark score", value: "Scored per host & baseline", badge: "Tracked", tone: "#0F766E" },
    ],
    footerNote: "Tenable · Qualys · Offline feeds · Posture checks",
  },
  {
    id: "evidence",
    label: "Audit Chain",
    shortLabel: "Evidence",
    icon: "link",
    accent: "#0F766E",
    statusTag: "Hash Chain Valid",
    targetSection: "nexdrift-security",
    metricValue: "8/8",
    metricLabel: "Signed Golden Snapshots",
    delta: "SHA-256",
    rows: [
      { key: "Audit ledger chain", value: "850+ verified ledger entries", badge: "Valid", tone: "#0F766E" },
      { key: "Weekly evidence PDF", value: "Signed bundle · Ready for audit", badge: "Exportable", tone: "#1D4ED8" },
      { key: "ITSM & SIEM sync", value: "ServiceNow · Splunk · Sentinel", badge: "28 Adapters", tone: "#0284C7" },
    ],
    footerNote: "Every decision cryptographically recorded & verifiable",
  },
];

export default function NexDriftHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = CONSOLE_VIEWS[activeIdx];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CONSOLE_VIEWS.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[600px] select-none"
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

      {/* Dark Console Frame inspired by the real NexDrift dark UI */}
      <div className="platform-dark-console relative overflow-hidden rounded-[24px] border border-[#1E3356] bg-[#0B1221] p-4 text-white shadow-[0_32px_72px_-24px_rgba(11,18,33,0.62)] sm:p-5">
        {/* Console Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span
              className="grid h-8 w-8 place-items-center rounded-xl text-white shadow-sm transition-colors duration-300"
              style={{ backgroundColor: active.accent }}
            >
              <NexDriftIcon name="fingerprint" size={18} />
            </span>
            <div>
              <div className="font-display text-[14px] font-extrabold leading-none text-white">
                NexDrift Console
              </div>
              <div className="mt-0.5 text-[10.5px] font-medium text-slate-400">
                Control Change · Prevent Deviation
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection(active.targetSection)}
            className="cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10.5px] font-bold text-[#5EEAD4] transition-colors hover:bg-white/12"
          >
            Inspect →
          </button>
        </div>

        {/* Interactive Console Module Tabs */}
        <div
          role="tablist"
          aria-label="NexDrift live console views"
          className="mt-3.5 flex flex-wrap gap-1.5"
        >
          {CONSOLE_VIEWS.map((view, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  isSelected
                    ? "text-white"
                    : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="nexDriftHeroTab"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: view.accent }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <NexDriftIcon name={view.icon} size={13} />
                  <span>{compact ? view.shortLabel : view.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Console Canvas */}
        <div className="mt-4 min-h-[252px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              {/* KPI Header Strip */}
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: active.accent }}
                  >
                    <NexDriftIcon name={active.icon} size={20} />
                  </span>
                  <div>
                    <div className="font-display text-[24px] font-black leading-none text-white">
                      {active.metricValue}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-300">
                      {active.metricLabel}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-[#0F766E]/35 px-3 py-1 text-[10.5px] font-extrabold text-[#5EEAD4]">
                  {active.delta}
                </span>
              </div>

              {/* Live Diff / Findings / Asset Rows */}
              <div className="space-y-2">
                {active.rows.map((row, rIdx) => (
                  <motion.div
                    key={row.key}
                    initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: rIdx * 0.06 }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111B2E] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-mono text-[11.5px] font-bold text-white">
                        {row.key}
                      </div>
                      <div className="mt-0.5 truncate font-mono text-[10.5px] text-slate-400">
                        {row.value}
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: row.tone }}
                    >
                      {row.badge}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Status Strip */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-300">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#0F766E] text-white">
              <NexDriftIcon name="verified" size={13} />
            </span>
            <span className="truncate">{active.footerNote}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {CONSOLE_VIEWS.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                aria-label={`View ${v.label}`}
                onClick={() => setActiveIdx(idx)}
                className="h-1.5 cursor-pointer rounded-full transition-all"
                style={{
                  width: idx === activeIdx ? 18 : 6,
                  backgroundColor: idx === activeIdx ? "#5EEAD4" : "#334155",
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
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#1D4ED8] text-white">
            <NexDriftIcon name="lock" size={15} />
          </span>
          <div className="text-left">
            <div className="font-display text-[11px] font-extrabold leading-tight text-[#0F172A] dark:text-white">
              On-Premises & Air-Gapped
            </div>
            <div className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
              RHEL 8/9 · PostgreSQL · Redis
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
