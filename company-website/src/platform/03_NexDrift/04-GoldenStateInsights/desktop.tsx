import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { NexDriftIcon } from "../shared";
import { goldenStateData } from "./data";

type InsightTab = "diff" | "inventory" | "predictive";

export default function GoldenStateInsightsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<InsightTab>("diff");

  const tabs: { id: InsightTab; label: string; accent: string }[] = [
    { id: "diff", label: "Golden State Diff", accent: "#1D4ED8" },
    { id: "inventory", label: "Living Inventory", accent: "#0F766E" },
    { id: "predictive", label: "Predictive Insights & AI", accent: "#1D4ED8" },
  ];

  return (
    <section
      id="nexdrift-goldenstate"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + 3-Tab Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {goldenStateData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {goldenStateData.titleStart}
              <span className="text-[#1D4ED8]">{goldenStateData.titleAccent}</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
              {goldenStateData.subtitle}
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#E1E9F5] bg-white p-1 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-[var(--text-muted)] dark:hover:text-[var(--text)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nexdriftGoldenTab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: tab.accent }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "diff" && (
            <motion.div
              key="diff"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 space-y-5"
            >
              {/* 3-Panel Golden State → Actual → Decision Pipeline */}
              <div className="grid grid-cols-[1fr_28px_1fr_28px_1.08fr] items-stretch gap-2">
                {/* Golden State */}
                <div className="flex flex-col rounded-xl border border-[#E1E9F5] bg-white p-5 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      Golden State
                    </span>
                    <span className="rounded-full bg-[#0F766E] px-3 py-0.5 text-[11px] font-bold tracking-[0.06em] text-white uppercase">
                      Signed
                    </span>
                  </div>
                  <div className="mt-4 space-y-3 font-mono text-[13px]">
                    {goldenStateData.diffLines.map((line) => (
                      <div
                        key={line.key}
                        className="flex items-center justify-between rounded-lg bg-[#F7FAFE] px-3 py-2 dark:bg-[var(--bg-soft)]"
                      >
                        <span className="text-[#475569] dark:text-[var(--text-muted)]">
                          {line.key}
                        </span>
                        <span className="font-bold text-[#0F172A] dark:text-[var(--text)]">
                          {line.golden}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center text-[#0F766E]">
                  <ArrowForwardIcon sx={{ fontSize: 20 }} />
                </div>

                {/* Actual State */}
                <div className="flex flex-col rounded-xl border border-[#E1E9F5] bg-white p-5 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      Actual state
                    </span>
                    <span className="rounded-full bg-[#1D4ED8] px-3 py-0.5 text-[11px] font-bold tracking-[0.06em] text-white uppercase">
                      09:30 Scan
                    </span>
                  </div>
                  <div className="mt-4 space-y-3 font-mono text-[13px]">
                    {goldenStateData.diffLines.map((line) => (
                      <div
                        key={line.key}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                          line.status === "unauthorized"
                            ? "bg-[#FEF2F2] dark:bg-rose-500/10"
                            : "bg-[#FFFBEB] dark:bg-amber-500/10"
                        }`}
                      >
                        <span className="text-[#475569] dark:text-[var(--text-muted)]">
                          {line.key}
                        </span>
                        <span
                          className={`font-bold ${
                            line.status === "unauthorized"
                              ? "text-[#DC2626] dark:text-rose-400"
                              : "text-[#B45309] dark:text-amber-300"
                          }`}
                        >
                          {line.actual}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center text-[#0F766E]">
                  <ArrowForwardIcon sx={{ fontSize: 20 }} />
                </div>

                {/* NexDrift Decides */}
                <div className="flex flex-col rounded-xl border border-[#1D4ED8]/30 bg-[#EEF3FD]/75 p-5 shadow-xs dark:border-[#1D4ED8]/40 dark:bg-[#1D4ED8]/15">
                  <div className="font-display text-[16px] font-bold text-[#0B2545] dark:text-white">
                    NexDrift decides
                  </div>
                  <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                    {goldenStateData.decisions.map((dec) => {
                      const bgColor =
                        dec.tone === "teal"
                          ? "#0F766E"
                          : dec.tone === "red"
                            ? "#DC2626"
                            : "#1D4ED8";
                      return (
                        <div
                          key={dec.title}
                          className="flex items-start gap-3 rounded-lg border border-white/80 bg-white/90 px-3.5 py-2.5 dark:border-white/10 dark:bg-[#0B172A]/80"
                        >
                          <span
                            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: bgColor }}
                          >
                            <NexDriftIcon name={dec.icon} size={15} />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                              {dec.title}
                            </div>
                            <div className="text-[12px] text-[#475569] dark:text-slate-300">
                              {dec.detail}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4 Bottom Capability Pillars */}
              <div className="grid grid-cols-4 gap-4">
                {goldenStateData.diffFeatures.map((feat) => (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: feat.accent }}
                    >
                      <NexDriftIcon name={feat.icon} size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {feat.title}
                      </div>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-[#475569] dark:text-[var(--text-muted)]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "inventory" && (
            <motion.div
              key="inventory"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 grid grid-cols-[1.25fr_1fr] items-stretch gap-6"
            >
              {/* Dark NexDrift Living Inventory Console */}
              <div className="platform-dark-console flex flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-5 text-white shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
                      Infrastructure · Assets
                    </div>
                    <div className="font-display text-[17px] font-bold text-white">
                      Every asset in one living inventory
                    </div>
                  </div>
                  <span className="rounded-full bg-[#1D4ED8] px-3 py-1 text-[11px] font-semibold text-white">
                    Live Discovery
                  </span>
                </div>

                {/* Stat Row */}
                <div className="mt-4 grid grid-cols-4 gap-2.5">
                  {goldenStateData.inventoryStats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5"
                    >
                      <div className="text-[10.5px] text-slate-400">{s.label}</div>
                      <div className="mt-1 font-display text-[22px] leading-none font-extrabold text-white">
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Asset Table */}
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0F1F38]">
                  <div className="grid grid-cols-[1.3fr_0.95fr_0.75fr_0.65fr_0.65fr] border-b border-white/10 px-3.5 py-2 text-[10.5px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                    <span>Asset</span>
                    <span>Environment</span>
                    <span>Health</span>
                    <span>Tier</span>
                    <span className="text-right">Freshness</span>
                  </div>
                  <div className="divide-y divide-white/[0.06]">
                    {goldenStateData.inventoryRows.map((row) => (
                      <div
                        key={row.host}
                        className="grid grid-cols-[1.3fr_0.95fr_0.75fr_0.65fr_0.65fr] items-center px-3.5 py-2.5 text-[12px]"
                      >
                        <div>
                          <div className="font-mono font-semibold text-white">{row.host}</div>
                          <div className="text-[10.5px] text-slate-400">{row.type}</div>
                        </div>
                        <span className="text-slate-300">{row.env}</span>
                        <span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                              row.health === "Online"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-rose-500/15 text-rose-300"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                row.health === "Online" ? "bg-emerald-400" : "bg-rose-400"
                              }`}
                            />
                            {row.health}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-sky-300">{row.tier}</span>
                        <span className="text-right font-mono text-[11px] text-slate-400">
                          {row.freshness}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 4 Features */}
              <div className="flex flex-col justify-between gap-3.5">
                {goldenStateData.inventoryFeatures.map((feat) => (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E1E9F5] bg-white p-4 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: feat.accent }}
                    >
                      <NexDriftIcon name={feat.icon} size={19} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {feat.title}
                      </div>
                      <p className="mt-1 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "predictive" && (
            <motion.div
              key="predictive"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 grid grid-cols-[1fr_1.28fr] items-stretch gap-6"
            >
              {/* Left 4 Explainable AI Pillars */}
              <div className="flex flex-col justify-between gap-3.5">
                {goldenStateData.predictiveFeatures.map((feat) => (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E1E9F5] bg-white p-4 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: feat.accent }}
                    >
                      <NexDriftIcon name={feat.icon} size={19} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {feat.title}
                      </div>
                      <p className="mt-1 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Dark Anomalies & 14-Day Forecast Console */}
              <div className="platform-dark-console flex flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-5 text-white shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
                      Governance · Anomalies
                    </div>
                    <div className="font-display text-[17px] font-bold text-white">
                      Spot trouble before it becomes an incident
                    </div>
                  </div>
                  <span className="rounded-full border border-[#5EEAD4]/30 bg-[#0F766E]/30 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5EEAD4]">
                    Holt-Winters · EWMA
                  </span>
                </div>

                {/* 4 Anomaly KPIs */}
                <div className="mt-4 grid grid-cols-4 gap-2.5">
                  {goldenStateData.anomalyStats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5"
                    >
                      <div className="text-[10.5px] text-slate-400">{s.label}</div>
                      <div
                        className="mt-1 font-display text-[22px] leading-none font-extrabold"
                        style={{ color: s.accent }}
                      >
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 14-Day Unauthorized Drift Forecast Chart */}
                <div className="mt-4 rounded-xl border border-white/10 bg-[#0F1F38] p-3.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-200">
                      Unauthorized drift forecast · next 14 days
                    </span>
                    <span className="font-mono text-[10.5px] text-[#5EEAD4]">
                      Explainable statistical model
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 520 120"
                    className="mt-2.5 h-[112px] w-full"
                    role="img"
                    aria-label="14-day unauthorized configuration drift forecast chart"
                  >
                    <defs>
                      <linearGradient id="ndForecastFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.03" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    {[25, 55, 85, 110].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="520"
                        y2={y}
                        stroke="rgba(255,255,255,0.07)"
                        strokeDasharray="3 4"
                      />
                    ))}
                    {/* Historical line + spike */}
                    <path
                      d="M 10 106 L 110 105 L 185 100 L 235 104 L 270 105 Q 290 36 308 102"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="2"
                    />
                    {/* Divider Today */}
                    <line
                      x1="312"
                      y1="14"
                      x2="312"
                      y2="112"
                      stroke="#5EEAD4"
                      strokeOpacity="0.55"
                      strokeDasharray="3 3"
                    />
                    <text x="317" y="23" fill="#5EEAD4" fontSize="9" fontFamily="monospace">
                      TODAY
                    </text>
                    {/* Confidence Band */}
                    <path
                      d="M 316 74 L 365 65 L 405 46 L 448 48 L 495 26 L 514 34 L 514 102 L 448 96 L 365 98 L 316 102 Z"
                      fill="url(#ndForecastFill)"
                    />
                    {/* Forecast dashed trajectory */}
                    <path
                      d="M 316 88 L 365 82 L 405 70 L 448 73 L 495 58 L 514 64"
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth="2.2"
                      strokeDasharray="5 4"
                    />
                  </svg>
                </div>

                {/* Bottom Prediction Tiles */}
                <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                  {goldenStateData.predictionTiles.map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
                    >
                      <div className="text-[10.5px] text-slate-400">{tile.label}</div>
                      <div className="mt-0.5 font-display text-[17px] font-bold text-white">
                        {tile.value}
                      </div>
                      <div className="text-[10px] text-slate-400">{tile.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
