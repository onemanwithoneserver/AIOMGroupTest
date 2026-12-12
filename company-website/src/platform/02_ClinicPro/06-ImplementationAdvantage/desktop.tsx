import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { ClinicProIcon } from "../shared";
import { implementationAdvantageData } from "./data";

export default function ImplementationAdvantageDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"phases" | "advantage">("phases");

  return (
    <section
      id="clinicpro-rollout"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-[660px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {implementationAdvantageData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {implementationAdvantageData.titleLead}{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                {implementationAdvantageData.titleAccent}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              {implementationAdvantageData.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Implementation and competitive advantage"
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE7F6] bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            {([
              { id: "phases", label: "5-Phase Rollout" },
              { id: "advantage", label: "Why AIOM Group" },
            ] as const).map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="clinicProRolloutTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeTab === "phases" ? (
              <motion.div
                key="phases"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="grid grid-cols-5 gap-4">
                  {implementationAdvantageData.phases.map((phase, idx) => (
                    <motion.div
                      key={phase.num}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                      className="flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-sm"
                          style={{ backgroundColor: phase.accent }}
                        >
                          <ClinicProIcon name={phase.icon} size={22} />
                        </span>
                        <span
                          className="font-display text-[22px] font-black"
                          style={{ color: phase.accent }}
                        >
                          {phase.num}
                        </span>
                      </div>

                      <div className="mt-5">
                        <h3 className="font-display text-[16.5px] font-extrabold text-[#0F172A] dark:text-white">
                          {phase.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#475569] dark:text-slate-300">
                          {phase.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#E1E9F5] bg-white px-5 py-3.5 text-[13px] font-medium text-[#334155] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0F766E] text-white">
                    <ClinicProIcon name="shield" size={16} />
                  </span>
                  <span>
                    <strong className="text-[#0F172A] dark:text-white">
                      Security & PDPA by design:
                    </strong>{" "}
                    role-based access, audit trails, and privacy controls run
                    through every implementation phase.
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="advantage"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 gap-5"
              >
                {implementationAdvantageData.advantages.map((adv) => (
                  <div
                    key={adv.title}
                    className="rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                    style={{
                      borderTopWidth: "4px",
                      borderTopColor: adv.accent,
                    }}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: adv.accent }}
                      >
                        <ClinicProIcon name={adv.icon} size={22} />
                      </span>
                      <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                        {adv.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-[#475569] dark:text-slate-300">
                      {adv.detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
