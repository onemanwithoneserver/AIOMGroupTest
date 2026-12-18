import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { implementationAdvantageData } from "./data";

type RolloutTab = "phases" | "advantage";

const ROLLOUT_TABS: readonly { id: RolloutTab; label: string }[] = [
  { id: "phases", label: "5-Phase Rollout" },
  { id: "advantage", label: "Why AIOM Group" },
];

const PHASE_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C"];

export default function ImplementationAdvantageDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<RolloutTab>("phases");

  return (
    <section
      id="clinicpro-rollout"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <RocketLaunchOutlinedIcon
                  sx={{ fontSize: 15, color: "#C2410C" }}
                  aria-hidden="true"
                />
              }
              label={implementationAdvantageData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {implementationAdvantageData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {implementationAdvantageData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={ROLLOUT_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="clinicProRolloutTabPill"
            ariaLabel="Implementation and competitive advantage"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "phases" ? (
              <motion.div
                key="phases"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-5 gap-4"
              >
                {implementationAdvantageData.phases.map((phase, idx) => {
                  const accent = PHASE_ACCENTS[idx % PHASE_ACCENTS.length];
                  return (
                    <motion.div
                      key={phase.num}
                      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.05 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      className="flex flex-col rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center justify-between">
                        <PlatformIconTile color={accent} size="md">
                          <ClinicProIcon name={phase.icon} size={18} />
                        </PlatformIconTile>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold"
                          style={{
                            backgroundColor: `${accent}16`,
                            color: accent,
                          }}
                        >
                          {phase.num}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                        {phase.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#475569] dark:text-slate-300">
                        {phase.detail}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="advantage"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-4 gap-5"
              >
                {implementationAdvantageData.advantages.map((adv, idx) => {
                  const accent = PHASE_ACCENTS[idx % PHASE_ACCENTS.length];
                  return (
                    <motion.div
                      key={adv.title}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.05 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <PlatformIconTile color={accent} size="md">
                        <ClinicProIcon name={adv.icon} size={18} />
                      </PlatformIconTile>
                      <h3 className="mt-4 font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                        {adv.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                        {adv.detail}
                      </p>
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
