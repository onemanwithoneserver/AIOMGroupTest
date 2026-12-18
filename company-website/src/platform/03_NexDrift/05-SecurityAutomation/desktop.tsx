import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { securityAutomationData } from "./data";

type SecTab = "findings" | "automation" | "evidence";

const SEC_TABS: readonly { id: SecTab; label: string }[] = [
  { id: "findings", label: "Findings Queue" },
  { id: "automation", label: "Governed Automation" },
  { id: "evidence", label: "Audit & Integrations" },
];

export default function SecurityAutomationDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<SecTab>("findings");

  return (
    <section
      id="nexdrift-security"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <SecurityOutlinedIcon
                  sx={{ fontSize: 15, color: "#0369A1" }}
                  aria-hidden="true"
                />
              }
              label={securityAutomationData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {securityAutomationData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {securityAutomationData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={SEC_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="nexDriftSecTabPill"
            ariaLabel="Security, automation and audit evidence"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "findings" && (
              <motion.div
                key="findings"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 gap-6"
              >
                <div className="col-span-6 rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] p-6 text-white shadow-[0_24px_56px_-20px_rgba(11,30,71,0.52)]">
                  <div className="grid grid-cols-4 gap-2.5">
                    {securityAutomationData.findingsStats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-[10px] border border-white/12 bg-white/[0.06] p-3 text-center"
                      >
                        <div
                          className="font-display text-[19px] font-extrabold"
                          style={{ color: st.accent }}
                        >
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-[10px] text-slate-300">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {securityAutomationData.findingsSample.map((f) => (
                      <div
                        key={f.finding}
                        className="flex items-center justify-between gap-3 rounded-[10px] border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-[12px]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-rose-500/25 px-2 py-0.5 text-[9.5px] font-bold uppercase text-rose-200">
                              {f.severity}
                            </span>
                            <span className="text-[11px] font-semibold text-sky-200">
                              {f.kind}
                            </span>
                          </div>
                          <div className="mt-1 truncate font-semibold text-white">
                            {f.finding}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-slate-300">
                          {f.host}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-6 grid grid-cols-2 gap-4">
                  {securityAutomationData.securityPillars.map((p, idx) => {
                    const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : idx === 2 ? "#0369A1" : "#6D28D9";
                    return (
                      <motion.div
                        key={p.title}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="md">
                          <NexDriftIcon name={p.icon} size={18} />
                        </PlatformIconTile>
                        <h3 className="mt-3.5 font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {p.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "automation" && (
              <motion.div
                key="automation"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] p-6 text-white shadow-[0_24px_56px_-20px_rgba(11,30,71,0.52)]">
                  <div className="grid grid-cols-4 items-center gap-3">
                    {securityAutomationData.workflowNodes.map((node, idx) => (
                      <div key={node.name} className="flex items-center gap-3">
                        <div className="flex-1 rounded-[10px] border border-white/15 bg-white/[0.06] p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                              {node.step}
                            </span>
                            <span
                              className="rounded-full px-2 py-0.5 text-[9.5px] font-bold text-white"
                              style={{ backgroundColor: node.tone }}
                            >
                              {node.status}
                            </span>
                          </div>
                          <div className="mt-2 font-mono text-[13px] font-bold text-white">
                            {node.name}
                          </div>
                        </div>
                        {idx < securityAutomationData.workflowNodes.length - 1 && (
                          <ArrowForwardIcon
                            sx={{ fontSize: 16, color: "#5EEAD4" }}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {securityAutomationData.automationPillars.map((p, idx) => {
                    const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : idx === 2 ? "#0369A1" : "#6D28D9";
                    return (
                      <motion.div
                        key={p.title}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="md">
                          <NexDriftIcon name={p.icon} size={18} />
                        </PlatformIconTile>
                        <h3 className="mt-3.5 font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {p.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "evidence" && (
              <motion.div
                key="evidence"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="grid grid-cols-3 gap-5">
                  {securityAutomationData.evidencePillars.map((p, idx) => {
                    const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : "#6D28D9";
                    return (
                      <div
                        key={p.title}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <div className="flex items-center gap-3">
                          <PlatformIconTile color={accent} size="sm">
                            <NexDriftIcon name={p.icon} size={15} />
                          </PlatformIconTile>
                          <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                            {p.title}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {p.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {securityAutomationData.integrations.map((grp, idx) => {
                    const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
                    return (
                      <div
                        key={grp.category}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <div className="flex items-center gap-2.5">
                          <PlatformIconTile color={accent} size="sm">
                            <NexDriftIcon name={grp.icon} size={14} />
                          </PlatformIconTile>
                          <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                            {grp.category}
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {grp.tools.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
