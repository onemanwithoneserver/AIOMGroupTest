import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { NexDriftIcon } from "../shared";
import { howItWorksData } from "./data";

export default function HowItWorksTablet() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"flow" | "compare">("flow");

  return (
    <section
      id="nexdrift-how"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[540px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {howItWorksData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {howItWorksData.titleStart}
              <span className="text-[#1D4ED8]">{howItWorksData.titleAccent}</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
            {[
              { id: "flow" as const, label: "5-Step Flow", accent: "#1D4ED8" },
              { id: "compare" as const, label: "Before & After", accent: "#0F766E" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-[#475569] dark:text-[var(--text-muted)]"
                }`}
                style={activeTab === tab.id ? { backgroundColor: tab.accent } : undefined}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {howItWorksData.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex items-center gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: pillar.accent }}
              >
                <NexDriftIcon name={pillar.icon} size={17} />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {pillar.title}
                </div>
                <div className="text-[11.5px] text-[#475569] dark:text-[var(--text-muted)]">
                  {pillar.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "flow" ? (
            <motion.div
              key="flow"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-2 gap-3.5">
                {howItWorksData.steps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                        style={{ backgroundColor: step.accent }}
                      >
                        <NexDriftIcon name={step.icon} size={18} />
                      </span>
                      <span
                        className="font-mono text-[12px] font-bold"
                        style={{ color: step.accent }}
                      >
                        {step.num}
                      </span>
                    </div>
                    <div className="mt-3 font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {step.title}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#475569] dark:text-[var(--text-muted)]">
                      {step.shortDesc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#1D4ED8]/25 bg-[#EEF3FD] px-5 py-3.5 text-center font-display text-[14px] font-bold text-[#0B2545] dark:bg-[#1D4ED8]/15 dark:text-white">
                “{howItWorksData.callout}”
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="compare"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid grid-cols-2 gap-3.5"
            >
              {howItWorksData.comparisons.map((row) => (
                <div
                  key={row.challenge}
                  className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                >
                  <div className="text-[13px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {row.challenge}
                  </div>
                  <div className="mt-2 flex items-start gap-2 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                      <CloseIcon sx={{ fontSize: 11 }} />
                    </span>
                    <span>{row.withoutText}</span>
                  </div>
                  <div className="mt-2 flex items-start gap-2 text-[12.5px] font-semibold text-[#0F172A] dark:text-white">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                      <CheckIcon sx={{ fontSize: 11 }} />
                    </span>
                    <span>{row.withText}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
