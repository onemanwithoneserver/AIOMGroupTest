import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { PlatformReveal, PlatformSpotlightCard } from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { trustAdoptionData } from "./data";

type TrustTab = "trust" | "value" | "availability";

export default function TrustAdoptionDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TrustTab>("trust");

  const tabs: { id: TrustTab; label: string; accent: string }[] = [
    { id: "trust", label: "Security & Deployment", accent: "#1D4ED8" },
    { id: "value", label: "Business Value & Adoption", accent: "#0F766E" },
    { id: "availability", label: "Availability & Pilot", accent: "#1D4ED8" },
  ];

  return (
    <section
      id="nexdrift-trust"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Tab Switcher */}
        <PlatformReveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {trustAdoptionData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {trustAdoptionData.titleStart}
              <span className="text-[#1D4ED8]">{trustAdoptionData.titleAccent}</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
              {trustAdoptionData.subtitle}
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
                      layoutId="nexdriftTrustTab"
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

        <AnimatePresence mode="wait">
          {activeTab === "trust" && (
            <motion.div
              key="trust"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 space-y-5"
            >
              <div className="grid grid-cols-4 gap-4">
                {trustAdoptionData.trustPillars.map((item) => (
                  <PlatformSpotlightCard
                    key={item.title}
                    className="liquid-glass rounded-xl p-5"
                  >
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: item.accent }}
                    >
                      <NexDriftIcon name={item.icon} size={19} />
                    </span>
                    <h3 className="mt-3.5 font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                      {item.desc}
                    </p>
                  </PlatformSpotlightCard>
                ))}
              </div>

              {/* Deployment Architecture Strip */}
              <div className="platform-dark-console flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1E293B] bg-[#0B172A] px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E] text-white">
                    <NexDriftIcon name="server" size={18} />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
                      Deployment Footprint
                    </div>
                    <div className="font-display text-[15px] font-bold text-white">
                      Self-hosted, sovereign & air-gap ready
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trustAdoptionData.deploymentSpecs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[12px] font-medium text-slate-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "value" && (
            <motion.div
              key="value"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 space-y-6"
            >
              {/* 4 Business Value Cards */}
              <div className="grid grid-cols-4 gap-4">
                {trustAdoptionData.valueCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-[#E1E9F5] bg-white p-5 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: card.accent }}
                    >
                      <NexDriftIcon name={card.icon} size={19} />
                    </span>
                    <h3 className="mt-3.5 font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569] dark:text-[var(--text-muted)]">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* 4-Phase Adoption Path */}
              <div className="rounded-2xl border border-[#E1E9F5] bg-white p-6 dark:border-[var(--border)] dark:bg-[var(--bg)]">
                <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                  Phased Rollout
                </div>
                <div className="mt-1 font-display text-[19px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  Four steps from discovery to governed automation
                </div>
                <div className="mt-5 grid grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] items-stretch gap-2">
                  {trustAdoptionData.adoptionPath.map((phase, idx) => (
                    <div key={phase.step} className="contents">
                      <div className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[12px] font-bold text-white"
                          style={{ backgroundColor: phase.accent }}
                        >
                          {phase.step}
                        </span>
                        <div className="mt-3 font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                          {phase.title}
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                          {phase.desc}
                        </p>
                      </div>
                      {idx < trustAdoptionData.adoptionPath.length - 1 && (
                        <div className="flex items-center justify-center text-[#0F766E]">
                          <ArrowForwardIcon sx={{ fontSize: 18 }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "availability" && (
            <motion.div
              key="availability"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 space-y-5"
            >
              <div className="grid grid-cols-2 gap-5">
                {/* Available Today */}
                <div className="rounded-2xl border border-[#E1E9F5] bg-white p-6 dark:border-[var(--border)] dark:bg-[var(--bg)]">
                  <div className="flex items-center justify-between border-b border-[#E1E9F5] pb-3 dark:border-[var(--border)]">
                    <h3 className="font-display text-[18px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      Available today
                    </h3>
                    <span className="rounded-full bg-[#0F766E] px-3 py-0.5 text-[11px] font-bold text-white uppercase">
                      Production Ready
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {trustAdoptionData.availableToday.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-[13px]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                          <CheckIcon sx={{ fontSize: 13 }} />
                        </span>
                        <span className="font-medium text-[#0F172A] dark:text-[var(--text)]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pilot & Roadmap */}
                <div className="flex flex-col rounded-2xl border border-[#E1E9F5] bg-white p-6 dark:border-[var(--border)] dark:bg-[var(--bg)]">
                  <div className="flex items-center justify-between border-b border-[#E1E9F5] pb-3 dark:border-[var(--border)]">
                    <h3 className="font-display text-[18px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      Pilot & roadmap
                    </h3>
                    <span className="rounded-full bg-[#1D4ED8] px-3 py-0.5 text-[11px] font-bold text-white uppercase">
                      Customer Pilots
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {trustAdoptionData.pilotRoadmap.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-[13px]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
                          <ScheduleOutlinedIcon sx={{ fontSize: 13 }} />
                        </span>
                        <span className="text-[#475569] dark:text-[var(--text-muted)]">{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-auto pt-4 text-[12px] italic text-[#475569] dark:text-[var(--text-muted)]">
                    {trustAdoptionData.roadmapNote}
                  </p>
                </div>
              </div>

              {/* 3-Step How to Start Bar */}
              <div className="grid grid-cols-3 gap-4">
                {trustAdoptionData.startSteps.map((s) => (
                  <div
                    key={s.step}
                    className="flex items-start gap-3.5 rounded-xl border border-[#1D4ED8]/25 bg-white p-4 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                      <NexDriftIcon name={s.icon} size={19} />
                    </span>
                    <div>
                      <div className="font-mono text-[10.5px] font-bold text-[#0F766E]">
                        {s.step}
                      </div>
                      <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {s.title}
                      </div>
                      <p className="mt-0.5 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
