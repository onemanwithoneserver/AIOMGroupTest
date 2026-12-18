import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon, MedisysSegmentedTabs } from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyMobile() {
  const reducedMotion = useReducedMotion();
  const [pathwayFilter, setPathwayFilter] = useState<CarePathway["id"]>("opd");
  const [activeStepNum, setActiveStepNum] = useState<number>(1);

  const activePathway =
    patientJourneyData.pathways.find((p) => p.id === pathwayFilter) ??
    patientJourneyData.pathways[0];

  const activeStep =
    patientJourneyData.steps.find(
      (s) => s.num === activeStepNum && activePathway.activeSteps.includes(s.num)
    ) ??
    patientJourneyData.steps.find((s) =>
      activePathway.activeSteps.includes(s.num)
    ) ??
    patientJourneyData.steps[0];

  return (
    <section
      id="medisys-journey"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <AltRouteOutlinedIcon
            sx={{ fontSize: 14, color: "#1D4ED8" }}
            aria-hidden="true"
          />
          <span>{patientJourneyData.eyebrow}</span>
        </span>
        <h2 className="mt-2.5 font-display text-[26px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {patientJourneyData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {patientJourneyData.titleAccent}
          </span>
        </h2>

        <div className="mt-4">
          <MedisysSegmentedTabs
            tabs={patientJourneyData.pathways.map((p) => ({
              id: p.id,
              label: p.shortTitle,
              accent: p.accent,
            }))}
            activeId={pathwayFilter}
            onChange={(nextId) => {
              setPathwayFilter(nextId);
              const nextP = patientJourneyData.pathways.find((p) => p.id === nextId);
              if (nextP && !nextP.activeSteps.includes(activeStepNum)) {
                setActiveStepNum(nextP.activeSteps[0]);
              }
            }}
            layoutId="medisysPathwayPillMobile"
            ariaLabel="Care pathways"
            compact
          />
        </div>

        {/* Horizontal Swipeable Stage Strip */}
        <div className="-mx-5 mt-5 flex gap-3 overflow-x-auto px-5 pb-2">
          {patientJourneyData.steps.map((step) => {
            const included = activePathway.activeSteps.includes(step.num);
            const isFocused = activeStep.num === step.num;
            return (
              <button
                key={step.num}
                type="button"
                disabled={!included}
                onClick={() => setActiveStepNum(step.num)}
                className={`flex w-[108px] shrink-0 cursor-pointer flex-col items-center rounded-[14px] border bg-[var(--surface-solid)] p-3 text-center transition-all disabled:cursor-default ${
                  included ? "opacity-100" : "opacity-35"
                }`}
                style={{
                  boxShadow: isFocused
                    ? `0 8px 20px -8px ${activePathway.accent}55, 0 0 0 2px ${activePathway.accent}`
                    : "0 4px 12px -4px rgba(15,23,42,0.08)",
                }}
              >
                <div className="relative">
                  <img
                    src={assetUrl(step.image)}
                    alt=""
                    loading="lazy"
                    className={`h-12 w-12 rounded-full object-cover ${included ? "" : "grayscale"}`}
                  />
                  <span
                    className="absolute -right-1 -bottom-1 grid h-5 w-5 place-items-center rounded-full text-white"
                    style={{ backgroundColor: included ? step.accent : "#64748B" }}
                  >
                    <MedisysIcon name={step.icon} size={11} />
                  </span>
                </div>
                <span className="mt-2 font-display text-[11.5px] font-bold leading-tight text-[#0F172A] dark:text-white">
                  {step.num}. {step.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="mt-4 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_10px_26px_-10px_rgba(15,23,42,0.12)]"
          style={{ borderColor: `${activePathway.accent}38` }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePathway.id}-${activeStep.num}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <div className="text-[12px] font-bold" style={{ color: activePathway.accent }}>
                Stage 0{activeStep.num} · {activeStep.title}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[#334155] dark:text-slate-300">
                {activeStep.detail}
              </p>
              <p className="mt-2.5 border-t border-[var(--border)] pt-2.5 text-[12px] leading-relaxed text-[#64748B] dark:text-slate-400">
                {activePathway.flow}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
