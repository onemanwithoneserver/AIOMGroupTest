import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  MedisysIcon,
  MedisysIconBadge,
  MedisysSegmentedTabs,
} from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyDesktop() {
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

  const progressPct = ((activeStep.num - 1) / (patientJourneyData.steps.length - 1)) * 100;

  return (
    <section
      id="medisys-journey"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Segmented Pathway Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
              <AltRouteOutlinedIcon
                sx={{ fontSize: 15, color: "#1D4ED8" }}
                aria-hidden="true"
              />
              <span>{patientJourneyData.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {patientJourneyData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {patientJourneyData.titleAccent}
              </span>
            </h2>
          </div>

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
            layoutId="medisysPathwayPill"
            ariaLabel="Care pathways"
          />
        </div>

        {/* Animated 8-Stage Connected Timeline Rail */}
        <div className="relative mt-12">
          {/* Dynamic Background Track + Animated Active Fill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[54px] right-[6%] left-[6%] h-[3px] overflow-hidden rounded-full bg-[#DCE7F6] dark:bg-slate-800"
          >
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, #1D4ED8 0%, ${activePathway.accent} 100%)`,
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-8 gap-3">
            {patientJourneyData.steps.map((step, idx) => {
              const included = activePathway.activeSteps.includes(step.num);
              const isFocused = activeStep.num === step.num;

              return (
                <motion.button
                  key={step.num}
                  type="button"
                  disabled={!included}
                  aria-pressed={included ? isFocused : undefined}
                  aria-controls="medisys-stage-detail"
                  onClick={() => setActiveStepNum(step.num)}
                  onMouseEnter={() => {
                    if (included) setActiveStepNum(step.num);
                  }}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  animate={{
                    y: !reducedMotion && isFocused ? -6 : 0,
                    opacity: included ? 1 : 0.36,
                  }}
                  transition={{
                    opacity: { duration: 0.25 },
                    y: { type: "spring", stiffness: 320, damping: 22 },
                    delay: idx * 0.03,
                  }}
                  className="group flex cursor-pointer flex-col items-center text-center disabled:cursor-default"
                >
                  <div className="relative pt-2.5 pb-3.5">
                    {isFocused && !reducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute top-2.5 left-0 h-[86px] w-[86px] rounded-full border-2"
                        style={{ borderColor: activePathway.accent }}
                      />
                    )}

                    {/* Stage Number Pill */}
                    <span
                      className="absolute top-0 left-1/2 z-20 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-[var(--bg-subtle)] font-mono text-[10.5px] font-extrabold text-white shadow-xs"
                      style={{
                        backgroundColor: included
                          ? isFocused
                            ? activePathway.accent
                            : "#0F172A"
                          : "#64748B",
                      }}
                    >
                      {step.num}
                    </span>

                    {/* Circular Stage Portrait */}
                    <div
                      className="h-[86px] w-[86px] overflow-hidden rounded-full bg-[var(--surface-solid)] p-1 transition-all duration-300"
                      style={{
                        boxShadow: isFocused
                          ? `0 14px 30px -10px ${activePathway.accent}55, 0 0 0 2.5px ${activePathway.accent}`
                          : "0 6px 18px -6px rgba(15,23,42,0.14)",
                      }}
                    >
                      <img
                        src={assetUrl(step.image)}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full rounded-full object-cover transition-transform duration-300 ${
                          included
                            ? "group-hover:scale-108"
                            : "grayscale"
                        }`}
                      />
                    </div>

                    {/* Glossy Bottom Icon Node */}
                    <span
                      className="absolute bottom-0 left-1/2 z-20 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-2 border-[var(--surface-solid)] text-white shadow-sm transition-transform duration-200 group-hover:scale-110"
                      style={{
                        background: included
                          ? `linear-gradient(145deg, ${step.accent} 0%, ${step.accent}DC 100%)`
                          : "#64748B",
                      }}
                    >
                      <MedisysIcon name={step.icon} size={15} />
                    </span>
                  </div>

                  <div
                    className={`mt-1.5 font-display text-[13px] font-bold leading-snug transition-colors ${
                      isFocused
                        ? "text-[#0F172A] dark:text-white"
                        : "text-[#334155] dark:text-slate-300"
                    }`}
                    style={isFocused ? { color: activePathway.accent } : undefined}
                  >
                    {step.title}
                  </div>
                  {!included && (
                    <span className="mt-0.5 text-[10px] font-semibold text-[#64748B] dark:text-slate-400">
                      Skipped
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Live Stage / Pathway Inspector + Shared Record Data Card */}
        <div className="mt-10 grid grid-cols-12 items-stretch gap-6">
          <div
            className="col-span-7 flex flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-colors duration-300 dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
            style={{
              borderColor: `${activePathway.accent}38`,
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activePathway.id}-${activeStep.num}`}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <MedisysIconBadge
                      icon={activePathway.icon}
                      color={activePathway.accent}
                      size="sm"
                    />
                    <span className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                      {activePathway.title} Flow
                    </span>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-2xs"
                    style={{ backgroundColor: activePathway.accent }}
                  >
                    {activePathway.activeSteps.length} Connected Stages
                  </span>
                </div>

                <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#334155] dark:text-slate-200">
                  {activePathway.flow}
                </p>

                <div
                  id="medisys-stage-detail"
                  aria-live="polite"
                  className="mt-4 flex items-center gap-3 rounded-[10px] bg-[var(--bg-subtle)] px-4 py-3 text-[13px] leading-relaxed text-[#334155] dark:text-slate-300"
                >
                  <MedisysIconBadge
                    icon={activeStep.icon}
                    color={activeStep.accent}
                    size="sm"
                  />
                  <div>
                    <strong className="font-display text-[#0F172A] dark:text-white">
                      Stage 0{activeStep.num} · {activeStep.title}:
                    </strong>{" "}
                    {activeStep.detail}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] dark:border-slate-700/80 dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]">
            <div className="flex items-center gap-2.5">
              <MedisysIconBadge icon="storage" color="#0F766E" size="sm" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                Shared Across Every Step
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {patientJourneyData.sharedItems.map((item) => (
                <motion.span
                  key={item.label}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--bg-subtle)] py-1.5 pr-3 pl-1.5 text-[12px] font-semibold text-[#0F172A] shadow-2xs dark:text-slate-100"
                >
                  <span
                    className="grid h-6 w-6 place-items-center rounded-[6px] text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    <MedisysIcon name={item.icon} size={13} />
                  </span>
                  <span>{item.label}</span>
                </motion.span>
              ))}
            </div>

            <p className="mt-4 text-[12px] leading-relaxed text-[#64748B] dark:text-slate-400">
              Zero re-entry between front-desk, clinical, diagnostic, pharmacy, and billing desks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
