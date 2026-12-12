import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { OrganNestIcon } from "../shared";
import { howOrganNestData } from "./data";

export default function HowOrganNestDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = howOrganNestData.steps[activeIdx] ?? howOrganNestData.steps[0];

  return (
    <section
      id="organnest-how"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-16 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        <div className="max-w-[680px]">
          <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {howOrganNestData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
            {howOrganNestData.titleStart}
            <span className="text-[#1D4ED8]">{howOrganNestData.titleAccent}</span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
            {howOrganNestData.subtitle}
          </p>
        </div>

        {/* 5 Interactive Pipeline Cards */}
        <div className="mt-8 grid grid-cols-5 gap-3.5">
          {howOrganNestData.steps.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group relative flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? "border-[#0F766E] bg-[#F7FAFE] shadow-md dark:bg-[var(--bg-soft)]"
                    : "border-[#E1E9F5] bg-white hover:border-[#0F766E]/45 hover:bg-[#F7FAFE]/60 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs transition-transform group-hover:scale-105"
                    style={{ backgroundColor: step.accent }}
                  >
                    <OrganNestIcon name={step.icon} size={19} />
                  </span>
                  <span
                    className="font-mono text-[12px] font-bold"
                    style={{ color: step.accent }}
                  >
                    {step.num}
                  </span>
                </div>

                <div className="mt-3.5 font-display text-[15.5px] leading-snug font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {step.title}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                  {step.desc}
                </p>

                <div className="mt-auto pt-3">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold"
                    style={{
                      backgroundColor: `${step.accent}16`,
                      color: step.accent,
                    }}
                  >
                    {step.tag}
                  </span>
                </div>

                {idx < howOrganNestData.steps.length - 1 && (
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

        {/* Active Step Inspector + Direct Connection Callout */}
        <div className="mt-5 grid grid-cols-[1.2fr_1fr] items-stretch gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.num}
              initial={reducedMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: 6 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-4 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] px-5 py-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                style={{ backgroundColor: activeStep.accent }}
              >
                <OrganNestIcon name={activeStep.icon} size={22} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#0F766E]">
                    STEP {activeStep.num}
                  </span>
                  <span className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {activeStep.title}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#475569] dark:text-[var(--text-muted)]">
                  {activeStep.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center rounded-xl border border-[#0F766E]/25 bg-[#F0FDF9] px-5 py-4 dark:border-teal-500/30 dark:bg-teal-500/10">
            <p className="font-display text-[14px] leading-[1.5] font-bold text-[#0B2545] dark:text-white">
              “{howOrganNestData.callout}”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
