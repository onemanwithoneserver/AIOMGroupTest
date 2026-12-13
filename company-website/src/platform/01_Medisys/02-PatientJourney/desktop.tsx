import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon } from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyDesktop() {
  const reducedMotion = useReducedMotion();
  const [pathwayFilter, setPathwayFilter] = useState<CarePathway["id"]>("opd");
  const [activeStepNum, setActiveStepNum] = useState<number>(1);

  const activePathway = patientJourneyData.pathways.find(
    (p) => p.id === pathwayFilter
  );
  const activeStep = patientJourneyData.steps.find(
    (s) => s.num === activeStepNum && activePathway?.activeSteps.includes(s.num)
  ) ?? patientJourneyData.steps.find((s) => activePathway?.activeSteps.includes(s.num));

  return (
    <>
      <section
        id="medisys-journey"
        className="relative scroll-mt-[68px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
          {/* Header + Pathway Filter Tabs */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[660px]">
              <div className="text-[13px] font-semibold text-[#476B70] dark:text-teal-200">
                {patientJourneyData.eyebrow}
              </div>
              <h2 className="mt-1.5 font-display text-[clamp(30px,3vw,42px)] leading-[1.1] font-bold tracking-[-0.025em] text-[#0F172A] dark:text-white">
                Captured Once, Used Everywhere
              </h2>
            </div>

            <div
              role="group"
              aria-label="Care pathways"
              className="medisys-pathway-options"
            >
              {patientJourneyData.pathways.map((pathway) => (
                <button
                  key={pathway.id}
                  type="button"
                  aria-pressed={pathwayFilter === pathway.id}
                  onClick={() => setPathwayFilter(pathway.id)}
                  className="medisys-pathway-tab"
                >
                  {pathway.title}
                </button>
              ))}
            </div>
          </div>

          {/* Animated 8-Stage Connected Timeline Rail */}
          <div className="relative mt-11">
            {/* Horizontal connecting line behind circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[52px] right-12 left-12 h-[2px] bg-[#DCE7F6] dark:bg-slate-800"
            >
              <motion.div
                initial={reducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-[linear-gradient(90deg,#769496_0%,#B3C9C6_100%)]"
              />
            </div>

            <div className="relative z-10 grid grid-cols-8 gap-3">
              {patientJourneyData.steps.map((step) => {
                const included = activePathway?.activeSteps.includes(step.num) ?? false;
                const isFocused = activeStep?.num === step.num;

                return (
                  <motion.button
                    key={step.num}
                    type="button"
                    disabled={!included}
                    aria-pressed={included ? isFocused : undefined}
                    aria-controls="medisys-stage-detail"
                    data-included={included}
                    onClick={() => setActiveStepNum(step.num)}
                    onMouseEnter={() => setActiveStepNum(step.num)}
                    animate={{
                      y: !reducedMotion && isFocused ? -4 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="medisys-stage-button group flex cursor-pointer flex-col items-center text-center disabled:cursor-default"
                  >
                    <div className="relative pt-2.5 pb-3.5">
                      <span
                        className="medisys-stage-badge absolute top-0 left-1/2 z-20 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-[#F7FAFE] font-display text-[11px] font-bold text-white dark:border-slate-900"
                      >
                        {step.num}
                      </span>

                      <div
                        className={`h-[86px] w-[86px] overflow-hidden rounded-full border-2 bg-white p-1 transition-all dark:bg-slate-900 ${
                          isFocused
                            ? "border-[#5F8588] shadow-[0_14px_28px_-10px_rgba(48,85,91,0.24)]"
                            : "border-[#DCE7F6] shadow-xs dark:border-slate-700"
                        }`}
                      >
                        <img
                          src={assetUrl(step.image)}
                          alt=""
                          loading="lazy"
                          className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <span
                        className="medisys-stage-badge absolute bottom-0 left-1/2 z-20 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-2 border-white text-white shadow-sm dark:border-slate-900"
                      >
                        <MedisysIcon name={step.icon} size={15} />
                      </span>
                    </div>

                    <div
                      className={`medisys-stage-title mt-1 font-display text-[13px] font-bold leading-snug transition-colors ${
                        isFocused
                          ? "text-[#315F61] dark:text-teal-200"
                          : "text-[#0F172A] dark:text-white"
                      }`}
                    >
                      {step.title}
                    </div>
                    {!included && <span className="sr-only">Not included in this pathway</span>}
                  </motion.button>
                );
              })}
            </div>
            <p className="mt-4 text-[12px] text-[#526679] dark:text-slate-300">
              Crossed-out stages are not included in the selected pathway.
            </p>
          </div>

          {/* Live Stage / Pathway Inspector + Shared Data Strip */}
          <div className="mt-9 grid grid-cols-12 items-stretch gap-5">
            <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePathway?.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#315F61] dark:text-teal-200">
                      <span className="medisys-stage-badge grid h-6 w-6 place-items-center rounded-md text-white">
                        {activePathway && <MedisysIcon name={activePathway.icon} size={14} />}
                      </span>
                      <span>{activePathway?.title} Flow</span>
                    </span>
                    <span className="rounded-full bg-[#E8F0F0] px-3 py-0.5 text-[11px] font-bold text-[#315F61] dark:bg-slate-800 dark:text-teal-200">
                      {activePathway?.activeSteps.length} Connected Steps
                    </span>
                  </div>

                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#334155] dark:text-slate-200">
                    {activePathway?.flow}
                  </p>
                  {activeStep && (
                    <p id="medisys-stage-detail" aria-live="polite" className="mt-3 border-t border-[#E1E9F5] pt-3 text-[13px] leading-relaxed text-[#475569] dark:border-slate-700 dark:text-slate-300">
                      <strong className="text-[#0F172A] dark:text-white">
                        Stage {activeStep.num}: {activeStep.title}.
                      </strong>{" "}
                      {activeStep.detail}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#476B70] dark:text-teal-200">
                <span className="medisys-stage-badge grid h-6 w-6 place-items-center rounded-md text-white">
                  <MedisysIcon name="storage" size={14} />
                </span>
                <span>Shared Across Every Step</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {patientJourneyData.sharedItems.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E1E9F5] bg-[#F7FAFE] py-1.5 pr-3 pl-1.5 text-[12px] font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100"
                  >
                    <span className="medisys-stage-badge grid h-5 w-5 place-items-center rounded-md text-white">
                      <MedisysIcon name={item.icon} size={13} />
                    </span>
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
