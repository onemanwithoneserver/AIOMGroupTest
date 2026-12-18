import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { howItWorksData } from "./data";

type HowTab = "lifecycle" | "comparison";

const HOW_TABS: readonly { id: HowTab; label: string }[] = [
  { id: "lifecycle", label: "5-Step Lifecycle" },
  { id: "comparison", label: "Without vs With NexDrift" },
];

const STEP_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C"];

export default function HowItWorksDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<HowTab>("lifecycle");
  const [activeIdx, setActiveIdx] = useState(0);

  const activeStep = howItWorksData.steps[activeIdx];
  const activeAccent = STEP_ACCENTS[activeIdx % STEP_ACCENTS.length];
  const progressPct = ((activeIdx + 1) / howItWorksData.steps.length) * 100;

  return (
    <section
      id="nexdrift-how"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <TimelineOutlinedIcon
                  sx={{ fontSize: 15, color: "#1D4ED8" }}
                  aria-hidden="true"
                />
              }
              label={howItWorksData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {howItWorksData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {howItWorksData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={HOW_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="nexDriftHowTabPill"
            ariaLabel="NexDrift workflow views"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "lifecycle" ? (
              <motion.div
                key="lifecycle"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* Interactive 5-Step Connected Stepper */}
                <div className="relative">
                  <div className="mb-3 h-[3px] w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <motion.div
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, #1D4ED8 0%, ${activeAccent} 100%)`,
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-5 gap-3.5">
                    {howItWorksData.steps.map((step, idx) => {
                      const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
                      const isSelected = idx === activeIdx;
                      return (
                        <motion.button
                          key={step.num}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          onMouseEnter={() => setActiveIdx(idx)}
                          whileHover={reducedMotion ? undefined : { y: -3 }}
                          className="cursor-pointer rounded-[14px] border bg-[var(--surface-solid)] p-4 text-left transition-all"
                          style={{
                            borderColor: isSelected ? accent : `${accent}35`,
                            boxShadow: isSelected
                              ? `0 16px 34px -12px ${accent}42, 0 0 0 1px ${accent}`
                              : "0 8px 22px -12px rgba(15,23,42,0.1)",
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <PlatformIconTile color={accent} size="sm">
                              <NexDriftIcon name={step.icon} size={15} />
                            </PlatformIconTile>
                            <span
                              className="rounded-full px-2 py-0.5 font-mono text-[10.5px] font-extrabold"
                              style={{
                                backgroundColor: `${accent}16`,
                                color: accent,
                              }}
                            >
                              {step.num}
                            </span>
                          </div>
                          <div className="mt-3 font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                            {step.title}
                          </div>
                          <p className="mt-1 text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                            {step.shortDesc}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Inspector + Sovereign Datacenter Photo */}
                <div className="grid grid-cols-12 items-stretch gap-6">
                  <div className="col-span-5 overflow-hidden rounded-[14px] border border-[#CBD5E1]/75 bg-slate-950 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)] dark:border-slate-700/80">
                    <div className="relative h-full min-h-[220px] w-full overflow-hidden">
                      <img
                        src={assetUrl("/images/nexdrift/datacenter-ops.jpg")}
                        alt="NexDrift sovereign infrastructure assurance data center"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/30 to-transparent" />
                      <div className="absolute right-4 bottom-4 left-4 text-white">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                          style={{ backgroundColor: activeAccent }}
                        >
                          {activeStep.tag}
                        </span>
                        <div className="mt-1.5 font-display text-[15.5px] font-bold">
                          Stage {activeStep.num} · {activeStep.title}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="col-span-7 flex flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
                    style={{ borderColor: `${activeAccent}38` }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStep.num}
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center gap-3">
                          <PlatformIconTile color={activeAccent} size="md">
                            <NexDriftIcon name={activeStep.icon} size={18} />
                          </PlatformIconTile>
                          <div>
                            <div
                              className="text-[11px] font-bold uppercase tracking-wider"
                              style={{ color: activeAccent }}
                            >
                              {activeStep.tag}
                            </div>
                            <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                              {activeStep.num} · {activeStep.title}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-3.5 text-[14px] leading-[1.68] text-[#334155] dark:text-slate-200">
                          {activeStep.detail}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-4">
                      {howItWorksData.pillars.map((pillar, pIdx) => {
                        const pColor = pIdx === 0 ? "#1D4ED8" : pIdx === 1 ? "#0F766E" : "#6D28D9";
                        return (
                          <div key={pillar.title} className="flex items-start gap-2.5">
                            <PlatformIconTile color={pColor} size="sm">
                              <NexDriftIcon name={pillar.icon} size={14} />
                            </PlatformIconTile>
                            <div className="min-w-0">
                              <div className="font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                                {pillar.title}
                              </div>
                              <div className="text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                                {pillar.desc}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="comparison"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-4"
              >
                {howItWorksData.comparisons.map((row, idx) => {
                  const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
                  return (
                    <motion.div
                      key={row.challenge}
                      whileHover={reducedMotion ? undefined : { y: -3 }}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center gap-3">
                        <PlatformIconTile color={accent} size="sm">
                          <NexDriftIcon name={row.icon} size={15} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                          {row.challenge}
                        </h3>
                      </div>
                      <div className="mt-3.5 space-y-2 border-t border-[var(--border)] pt-3 text-[12.5px]">
                        <div className="flex items-start gap-2 text-[#64748B] dark:text-slate-400">
                          <HighlightOffRoundedIcon
                            sx={{ fontSize: 16, color: "#BE123C" }}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{row.withoutText}</span>
                        </div>
                        <div className="flex items-start gap-2 font-semibold text-[#0F172A] dark:text-white">
                          <CheckCircleOutlineRoundedIcon
                            sx={{ fontSize: 16, color: "#0F766E" }}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{row.withText}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
