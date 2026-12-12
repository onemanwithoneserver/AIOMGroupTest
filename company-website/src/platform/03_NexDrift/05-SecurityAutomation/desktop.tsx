import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { NexDriftIcon } from "../shared";
import { securityAutomationData } from "./data";

type OpsMode = "findings" | "automation";

export default function SecurityAutomationDesktop() {
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<OpsMode>("findings");

  const modeTabs: { id: OpsMode; label: string; accent: string }[] = [
    { id: "findings", label: "Security Findings Queue", accent: "#1D4ED8" },
    { id: "automation", label: "Governed Automation", accent: "#0F766E" },
  ];

  const activePillars =
    mode === "findings"
      ? securityAutomationData.securityPillars
      : securityAutomationData.automationPillars;

  return (
    <section
      id="nexdrift-security"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-16 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1320px] space-y-16 px-[clamp(24px,3.5vw,48px)]">
        {/* BAND 1: Security Findings & Governed Automation */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[650px]">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                {securityAutomationData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
                {securityAutomationData.titleStart}
                <span className="text-[#1D4ED8]">{securityAutomationData.titleAccent}</span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
                {securityAutomationData.subtitle}
              </p>
            </div>

            <div className="inline-flex rounded-full border border-[#E1E9F5] bg-[#F7FAFE] p-1 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
              {modeTabs.map((tab) => {
                const isActive = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0F172A] dark:text-[var(--text-muted)] dark:hover:text-[var(--text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nexdriftSecModeTab"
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
            <motion.div
              key={mode}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 grid grid-cols-[1.22fr_1fr] items-stretch gap-6"
            >
              {/* Left Interactive Dark Console */}
              {mode === "findings" ? (
                <div className="platform-dark-console flex flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
                        Security · Unified Queue
                      </div>
                      <div className="font-display text-[17px] font-bold text-white">
                        Security findings in one lifecycle
                      </div>
                    </div>
                    <span className="rounded-full bg-[#1D4ED8] px-3 py-1 text-[11px] font-semibold text-white">
                      Run detectors
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2.5">
                    {securityAutomationData.findingsStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5"
                      >
                        <div className="text-[10.5px] text-slate-400">{stat.label}</div>
                        <div
                          className="mt-1 font-display text-[21px] leading-none font-extrabold"
                          style={{ color: stat.accent }}
                        >
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0F1F38]">
                    <div className="grid grid-cols-[80px_100px_1fr_92px] border-b border-white/10 px-3.5 py-2 text-[10.5px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                      <span>Severity</span>
                      <span>Kind</span>
                      <span>Finding</span>
                      <span className="text-right">Host</span>
                    </div>
                    <div className="divide-y divide-white/[0.06]">
                      {securityAutomationData.findingsSample.map((row) => (
                        <div
                          key={row.finding}
                          className="grid grid-cols-[80px_100px_1fr_92px] items-center px-3.5 py-3 text-[12px]"
                        >
                          <span>
                            <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10.5px] font-bold text-rose-300 uppercase">
                              {row.severity}
                            </span>
                          </span>
                          <span className="text-slate-300">{row.kind}</span>
                          <span className="font-medium text-white">{row.finding}</span>
                          <span className="text-right font-mono text-[11px] text-sky-300">
                            {row.host}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="platform-dark-console flex flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
                        Automation · Visual Canvas
                      </div>
                      <div className="font-display text-[17px] font-bold text-white">
                        Automate safely, with approvals & rollback
                      </div>
                    </div>
                    <span className="rounded-full bg-[#0F766E] px-3 py-1 text-[11px] font-semibold text-white">
                      Policy Gated
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {securityAutomationData.automationStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5"
                      >
                        <div className="text-[10.5px] text-slate-400">{stat.label}</div>
                        <div
                          className="mt-1 font-display text-[22px] leading-none font-extrabold"
                          style={{ color: stat.accent }}
                        >
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Visual Node Canvas */}
                  <div className="mt-4 flex flex-1 flex-col justify-center rounded-xl border border-white/10 bg-[#0F1F38] p-4">
                    <div className="text-[10.5px] font-bold tracking-[0.1em] text-slate-400 uppercase">
                      Active remediation flow · drift.detected
                    </div>
                    <div className="mt-3.5 grid grid-cols-[1fr_18px_1fr_18px_1fr_18px_1fr] items-center gap-1">
                      {securityAutomationData.workflowNodes.map((node, idx) => (
                        <div key={node.name} className="contents">
                          <div className="rounded-xl border border-white/15 bg-[#0B172A] p-3">
                            <span
                              className="inline-block rounded-full px-2 py-0.5 text-[9.5px] font-bold text-white uppercase"
                              style={{ backgroundColor: node.tone }}
                            >
                              {node.step}
                            </span>
                            <div className="mt-2 font-mono text-[11.5px] font-bold text-white">
                              {node.name}
                            </div>
                            <div className="mt-1 text-[10.5px] text-[#5EEAD4]">
                              {node.status}
                            </div>
                          </div>
                          {idx < securityAutomationData.workflowNodes.length - 1 && (
                            <div className="flex justify-center text-[#5EEAD4]">
                              <ArrowForwardIcon sx={{ fontSize: 15 }} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Right 4 Pillars */}
              <div className="flex flex-col justify-between gap-3.5">
                {activePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 transition-shadow hover:bg-white hover:shadow-md dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: pillar.accent }}
                    >
                      <NexDriftIcon name={pillar.icon} size={19} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BAND 2: Tamper-Evident Evidence & 28 Enterprise Integrations */}
        <div className="border-t border-[#E1E9F5] pt-14 dark:border-[var(--border)]">
          <div className="grid grid-cols-[1fr_1.15fr] items-start gap-8">
            {/* Left: Audit Chain & Evidence */}
            <div>
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                {securityAutomationData.evidenceEyebrow}
              </div>
              <h3 className="mt-2 font-display text-[clamp(26px,2.8vw,36px)] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
                {securityAutomationData.evidenceTitleStart}
                <span className="text-[#1D4ED8]">
                  {securityAutomationData.evidenceTitleAccent}
                </span>
              </h3>

              {/* 3 Ledger Badges */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {securityAutomationData.evidenceStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#1E293B] bg-[#0B172A] p-3.5 text-white"
                  >
                    <div className="text-[10.5px] font-semibold text-slate-400">
                      {stat.label}
                    </div>
                    <div className="mt-1 font-display text-[20px] font-extrabold text-[#5EEAD4]">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[10.5px] leading-snug text-slate-300">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* 3 Evidence Pillars */}
              <div className="mt-5 space-y-3">
                {securityAutomationData.evidencePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: pillar.accent }}
                    >
                      <NexDriftIcon name={pillar.icon} size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {pillar.title}
                      </div>
                      <p className="mt-0.5 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 6-Group Integration Matrix */}
            <div className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
              <div className="flex items-center justify-between border-b border-[#E1E9F5] pb-4 dark:border-[var(--border)]">
                <div>
                  <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                    28 Built-In Adapters
                  </div>
                  <div className="mt-0.5 font-display text-[19px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    Enterprise Integration Ecosystem
                  </div>
                </div>
                <span className="rounded-full bg-[#1D4ED8] px-3 py-1 text-[11px] font-bold text-white">
                  API & Webhooks
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3.5">
                {securityAutomationData.integrations.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                        style={{ backgroundColor: group.accent }}
                      >
                        <NexDriftIcon name={group.icon} size={16} />
                      </span>
                      <span className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {group.category}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[#E1E9F5] bg-[#F7FAFE] px-2 py-0.5 text-[11.5px] font-medium text-[#475569] dark:border-[var(--border)] dark:bg-[var(--bg-soft)] dark:text-[var(--text-muted)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
