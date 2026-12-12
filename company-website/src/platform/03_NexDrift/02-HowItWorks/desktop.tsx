import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import { PlatformReveal, PlatformSpotlightCard } from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { howItWorksData } from "./data";

const NEXDRIFT_SECTIONS = [
  { id: "nexdrift-how", label: "How It Works", accent: "#1D4ED8" },
  { id: "nexdrift-estate", label: "Estate & Modules", accent: "#0F766E" },
  { id: "nexdrift-goldenstate", label: "Golden State & AI", accent: "#1D4ED8" },
  { id: "nexdrift-security", label: "Security & Automation", accent: "#0F766E" },
  { id: "nexdrift-trust", label: "Trust & Rollout", accent: "#1D4ED8" },
] as const;

type HowTab = "flow" | "compare";

export default function HowItWorksDesktop({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<HowTab>("flow");
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeStep = howItWorksData.steps[activeStepIdx] ?? howItWorksData.steps[0];

  const tabs: { id: HowTab; label: string; accent: string }[] = [
    { id: "flow", label: "Five-Step Lifecycle", accent: "#1D4ED8" },
    { id: "compare", label: "Without vs. With NexDrift", accent: "#0F766E" },
  ];

  return (
    <>
      <PlatformFloatingNav
        productName="NexDrift"
        productAccent="#1D4ED8"
        heroId="nexdrift-hero"
        endSectionId="nexdrift-trust"
        sections={NEXDRIFT_SECTIONS}
        layoutId="nexdriftQuickNavPill"
        onNavigate={onNavigate}
      />

      <section
        id="nexdrift-how"
        className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
      >
        <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
          {/* Header Row */}
          <PlatformReveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[660px]">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                {howItWorksData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
                {howItWorksData.titleStart}
                <span className="text-[#1D4ED8]">{howItWorksData.titleAccent}</span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
                {howItWorksData.subtitle}
              </p>
            </div>

            {/* Segmented Tab Switcher */}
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
                        layoutId="nexdriftHowTab"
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
          </PlatformReveal>

          {/* 3 Core Solution Pillars Strip */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {howItWorksData.pillars.map((pillar) => (
              <PlatformSpotlightCard
                key={pillar.title}
                className="liquid-glass flex items-center gap-3.5 rounded-xl px-4 py-3.5"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                  style={{ backgroundColor: pillar.accent }}
                >
                  <NexDriftIcon name={pillar.icon} size={19} />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {pillar.title}
                  </div>
                  <div className="text-[12.5px] leading-snug text-[#475569] dark:text-[var(--text-muted)]">
                    {pillar.desc}
                  </div>
                </div>
              </PlatformSpotlightCard>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "flow" ? (
              <motion.div
                key="flow"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="mt-8"
              >
                {/* 5-Step Interactive Pipeline */}
                <div className="grid grid-cols-5 gap-3.5">
                  {howItWorksData.steps.map((step, idx) => {
                    const isActive = idx === activeStepIdx;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={`group relative flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-all ${
                          isActive
                            ? "border-[#1D4ED8] bg-white shadow-md dark:bg-[var(--bg)]"
                            : "border-[#E1E9F5] bg-white/85 hover:border-[#1D4ED8]/45 hover:bg-white dark:border-[var(--border)] dark:bg-[var(--bg)]/80"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs transition-transform group-hover:scale-105"
                            style={{ backgroundColor: step.accent }}
                          >
                            <NexDriftIcon name={step.icon} size={19} />
                          </span>
                          <span
                            className="font-mono text-[12px] font-bold"
                            style={{ color: step.accent }}
                          >
                            {step.num}
                          </span>
                        </div>

                        <div className="mt-3.5 font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                          {step.title}
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                          {step.shortDesc}
                        </p>

                        <div className="mt-auto pt-3">
                          <span
                            className="inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold"
                            style={{
                              backgroundColor: `${step.accent}14`,
                              color: step.accent,
                            }}
                          >
                            {step.tag}
                          </span>
                        </div>

                        {idx < howItWorksData.steps.length - 1 && (
                          <span
                            className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#E1E9F5] bg-white p-0.5 text-[#0F766E] shadow-xs xl:flex dark:border-[var(--border)] dark:bg-[var(--bg)]"
                            aria-hidden="true"
                          >
                            <ArrowForwardIcon sx={{ fontSize: 13 }} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Step Deep-Dive + Principle Callout */}
                <div className="mt-5 grid grid-cols-[1.2fr_1fr] items-stretch gap-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.num}
                      initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, x: 6 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-4 rounded-xl border border-[#E1E9F5] bg-white px-5 py-4 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
                    >
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: activeStep.accent }}
                      >
                        <NexDriftIcon name={activeStep.icon} size={22} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#0F766E]">
                            STEP {activeStep.num}
                          </span>
                          <span className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                            {activeStep.title} — {activeStep.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-[13.5px] leading-[1.55] text-[#475569] dark:text-[var(--text-muted)]">
                          {activeStep.detail}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center rounded-xl border border-[#1D4ED8]/25 bg-[#EEF3FD] px-5 py-4 dark:border-[#1D4ED8]/35 dark:bg-[#1D4ED8]/15">
                    <p className="font-display text-[14.5px] leading-[1.45] font-bold text-[#0B2545] dark:text-white">
                      “{howItWorksData.callout}”
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="compare"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="mt-8 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <div className="grid grid-cols-[200px_1fr_40px_1fr] items-center border-b border-[#E1E9F5] bg-[#F7FAFE] px-5 py-3 text-[11px] font-bold tracking-[0.1em] uppercase dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
                  <span className="text-[#475569]">Challenge</span>
                  <span className="text-[#DC2626]">Without NexDrift</span>
                  <span />
                  <span className="text-[#0F766E]">With NexDrift</span>
                </div>

                <div className="divide-y divide-[#E1E9F5] dark:divide-[var(--border)]">
                  {howItWorksData.comparisons.map((row) => (
                    <div
                      key={row.challenge}
                      className="grid grid-cols-[200px_1fr_40px_1fr] items-center gap-3 px-5 py-3.5 transition-colors hover:bg-[#F7FAFE]/70 dark:hover:bg-[var(--bg-soft)]/50"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                          <NexDriftIcon name={row.icon} size={15} />
                        </span>
                        <span className="text-[13px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                          {row.challenge}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg border border-[#FEE2E2] bg-[#FEF2F2]/70 px-3 py-2 text-[13px] text-[#475569] dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-slate-300">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                          <CloseIcon sx={{ fontSize: 13 }} />
                        </span>
                        <span>{row.withoutText}</span>
                      </div>

                      <div className="flex justify-center text-[#0F766E]">
                        <ArrowForwardIcon sx={{ fontSize: 17 }} />
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg border border-[#0F766E]/25 bg-[#F0FDF9] px-3 py-2 text-[13px] font-semibold text-[#0F172A] dark:border-teal-500/25 dark:bg-teal-500/10 dark:text-white">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                          <CheckIcon sx={{ fontSize: 13 }} />
                        </span>
                        <span>{row.withText}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
