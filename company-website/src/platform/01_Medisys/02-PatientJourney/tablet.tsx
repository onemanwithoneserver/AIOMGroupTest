import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  MedisysIconBadge,
  MedisysSegmentedTabs,
} from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyTablet() {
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
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <AltRouteOutlinedIcon
            sx={{ fontSize: 15, color: "#1D4ED8" }}
            aria-hidden="true"
          />
          <span>{patientJourneyData.eyebrow}</span>
        </span>

        <h2 className="mt-3 font-display text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {patientJourneyData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {patientJourneyData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <MedisysSegmentedTabs
            tabs={patientJourneyData.pathways.map((p) => ({
              id: p.id,
              label: p.title,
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
            layoutId="medisysPathwayPillTablet"
            ariaLabel="Care pathways"
          />
        </div>

        <div className="mt-8 grid grid-cols-4 gap-4">
          {patientJourneyData.steps.map((step) => {
            const included = activePathway.activeSteps.includes(step.num);
            const isFocused = activeStep.num === step.num;
            return (
              <button
                key={step.num}
                type="button"
                disabled={!included}
                onClick={() => setActiveStepNum(step.num)}
                className={`flex cursor-pointer flex-col items-center rounded-[14px] bg-[var(--surface-solid)] p-4 text-center transition-all disabled:cursor-default ${
                  included ? "opacity-100" : "opacity-40"
                }`}
                style={{
                  boxShadow: isFocused
                    ? `0 12px 26px -10px ${activePathway.accent}50, 0 0 0 2px ${activePathway.accent}`
                    : "0 6px 18px -6px rgba(15,23,42,0.09)",
                }}
              >
                <div className="relative">
                  <img
                    src={assetUrl(step.image)}
                    alt=""
                    loading="lazy"
                    className={`h-16 w-16 rounded-full object-cover ${
                      included ? "" : "grayscale"
                    }`}
                  />
                  <span
                    className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full font-mono text-[10px] font-extrabold text-white"
                    style={{ backgroundColor: included ? step.accent : "#64748B" }}
                  >
                    {step.num}
                  </span>
                </div>
                <div className="mt-2.5 font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                  {step.title}
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="mt-6 rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-colors duration-300"
          style={{ borderColor: `${activePathway.accent}38` }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePathway.id}-${activeStep.num}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                  {activePathway.title} · Stage 0{activeStep.num} ({activeStep.title})
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                  style={{ backgroundColor: activePathway.accent }}
                >
                  {activePathway.activeSteps.length} Stages
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155] dark:text-slate-300">
                {activePathway.flow}
              </p>
              <p className="mt-2.5 rounded-[8px] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-[12.5px] text-[#334155] dark:text-slate-300">
                <strong className="text-[#0F172A] dark:text-white">
                  {activeStep.title}:
                </strong>{" "}
                {activeStep.detail}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
            {patientJourneyData.sharedItems.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--bg-subtle)] py-1 pr-2.5 pl-1.5 text-[11.5px] font-semibold text-[#0F172A] dark:text-slate-100"
              >
                <MedisysIconBadge icon={item.icon} color={item.color} size="sm" className="!h-5 !w-5 !rounded-[5px]" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
