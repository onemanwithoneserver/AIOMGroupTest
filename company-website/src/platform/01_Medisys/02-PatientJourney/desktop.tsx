import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { useAppStore } from "../../../components/store/useAppStore";
import { MedisysIcon } from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

const MEDISYS_SECTIONS = [
  { id: "medisys-journey", label: "Patient Journey", accent: "#1D4ED8" },
  { id: "medisys-workflows", label: "Clinical Ops", accent: "#0F766E" },
  { id: "medisys-ecosystem", label: "Platform Hub", accent: "#0284C7" },
  { id: "medisys-extensions", label: "LATA & EasyDoc", accent: "#7C3AED" },
  { id: "medisys-governance", label: "Analytics & Go-Live", accent: "#0F766E" },
] as const;

type PathwayFilter = "all" | CarePathway["id"];

export default function PatientJourneyDesktop() {
  const reducedMotion = useReducedMotion();
  const setServicesSubNavActive = useAppStore((s) => s.setServicesSubNavActive);

  const [showSectionBar, setShowSectionBar] = useState(false);
  const [inViewSection, setInViewSection] = useState<string>("medisys-journey");
  const [pathwayFilter, setPathwayFilter] = useState<PathwayFilter>("all");
  const [activeStepNum, setActiveStepNum] = useState<number>(1);

  useEffect(() => {
    let rafId = 0;

    const evaluateBar = () => {
      rafId = 0;
      const heroEl = document.getElementById("medisys-hero");
      const govEl = document.getElementById("medisys-governance");
      if (!heroEl || !govEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const govRect = govEl.getBoundingClientRect();
      const active = heroRect.bottom <= 12 && govRect.bottom > 110;
      setShowSectionBar(active);
      setServicesSubNavActive(active);
    };

    const scheduleEval = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluateBar);
    };

    evaluateBar();
    window.addEventListener("scroll", scheduleEval, { passive: true });
    window.addEventListener("resize", scheduleEval);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEval);
      window.removeEventListener("resize", scheduleEval);
      setServicesSubNavActive(false);
    };
  }, [setServicesSubNavActive]);

  useEffect(() => {
    const els = MEDISYS_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setInViewSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function jumpToSection(id: string) {
    setInViewSection(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  const activePathway = patientJourneyData.pathways.find(
    (p) => p.id === pathwayFilter
  );
  const activeStep =
    patientJourneyData.steps.find((s) => s.num === activeStepNum) ??
    patientJourneyData.steps[0];

  const pathwayTabs: { id: PathwayFilter; label: string; accent: string }[] = [
    { id: "all", label: "All 8 Stages", accent: "#1D4ED8" },
    { id: "opd", label: "OPD Pathway", accent: "#1D4ED8" },
    { id: "ipd", label: "IPD Pathway", accent: "#0F766E" },
    { id: "emergency", label: "Emergency Pathway", accent: "#0B2545" },
  ];

  return (
    <>
      <AnimatePresence>
        {showSectionBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -72, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
          >
            <div className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[54px] w-fit max-w-full items-center justify-center overflow-hidden rounded-full px-3.5">
              <nav
                aria-label="MEDISYS sections"
                className="relative z-10 flex items-center gap-0.5 overflow-x-auto p-1"
              >
                {MEDISYS_SECTIONS.map((sec) => {
                  const isActive = inViewSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                        isActive
                          ? "font-bold text-[#0F172A] dark:text-white"
                          : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="medisysQuickNavPill"
                          transition={{ duration: 0.22 }}
                          className="absolute inset-x-3 bottom-0 z-10 h-0.5 rounded-full"
                          style={{ backgroundColor: sec.accent }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 whitespace-nowrap">
                        {sec.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="medisys-journey"
        className="relative scroll-mt-[68px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
          {/* Header + Pathway Filter Tabs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <div className="max-w-[660px]">
              <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                {patientJourneyData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
                Captured Once,{" "}
                <span className="text-[#1D4ED8] dark:text-sky-400">
                  Used Everywhere
                </span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
                Registration to discharge on a single continuous record — select a
                pathway to trace its clinical flow.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Care pathways"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#DCE7F6] bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
            >
              {pathwayTabs.map((tab) => {
                const isSelected = pathwayFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setPathwayFilter(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                      isSelected
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="journeyPathwayTab"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: tab.accent }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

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
                className="h-full w-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
              />
            </div>

            <div className="relative z-10 grid grid-cols-8 gap-3">
              {patientJourneyData.steps.map((step, idx) => {
                const included =
                  !activePathway || activePathway.activeSteps.includes(step.num);
                const isFocused = activeStepNum === step.num;
                const accent = idx < 4 ? "#1D4ED8" : "#0F766E";

                return (
                  <motion.button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStepNum(step.num)}
                    onMouseEnter={() => setActiveStepNum(step.num)}
                    animate={{
                      opacity: included ? 1 : 0.28,
                      y: isFocused && included ? -4 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="group flex cursor-pointer flex-col items-center text-center"
                  >
                    <div className="relative pt-2.5 pb-3.5">
                      <span
                        className="absolute top-0 left-1/2 z-20 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-[#F7FAFE] font-display text-[11px] font-extrabold text-white dark:border-slate-900"
                        style={{ backgroundColor: accent }}
                      >
                        {step.num}
                      </span>

                      <div
                        className={`h-[86px] w-[86px] overflow-hidden rounded-full border-2 bg-white p-1 transition-all dark:bg-slate-900 ${
                          isFocused
                            ? "border-[#1D4ED8] shadow-[0_14px_28px_-10px_rgba(29,78,216,0.38)]"
                            : "border-[#DCE7F6] shadow-xs dark:border-slate-700"
                        }`}
                      >
                        <img
                          src={assetUrl(step.image)}
                          alt={step.title}
                          loading="lazy"
                          className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <span
                        className="absolute bottom-0 left-1/2 z-20 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-2 border-white text-white shadow-sm dark:border-slate-900"
                        style={{ backgroundColor: accent }}
                      >
                        <MedisysIcon name={step.icon} size={15} />
                      </span>
                    </div>

                    <div
                      className={`mt-1 font-display text-[13px] font-bold leading-snug transition-colors ${
                        isFocused
                          ? "text-[#1D4ED8] dark:text-sky-300"
                          : "text-[#0F172A] dark:text-white"
                      }`}
                    >
                      {step.title}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Live Stage / Pathway Inspector + Shared Data Strip */}
          <div className="mt-9 grid grid-cols-12 items-stretch gap-5">
            <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePathway ? activePathway.id : `step-${activeStep.num}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                      <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0F766E] text-white">
                        <MedisysIcon
                          name={activePathway ? activePathway.icon : activeStep.icon}
                          size={14}
                        />
                      </span>
                      <span>
                        {activePathway
                          ? `${activePathway.title} Flow`
                          : `Stage 0${activeStep.num} · ${activeStep.title}`}
                      </span>
                    </span>
                    <span className="rounded-full bg-[#EEF3FD] px-3 py-0.5 text-[11px] font-bold text-[#1D4ED8] dark:bg-sky-950 dark:text-sky-300">
                      {activePathway
                        ? `${activePathway.activeSteps.length} Connected Steps`
                        : "Zero Duplicate Entry"}
                    </span>
                  </div>

                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#334155] dark:text-slate-200">
                    {activePathway ? activePathway.flow : activeStep.detail}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E1E9F5] pt-3.5 text-[12px] font-semibold text-[#475569] dark:border-slate-800 dark:text-slate-300">
                <span className="text-[#0F172A] dark:text-white">Quick pathways:</span>
                {patientJourneyData.pathways.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      setPathwayFilter(pathwayFilter === p.id ? "all" : p.id)
                    }
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                      pathwayFilter === p.id
                        ? "border-[#1D4ED8] bg-[#EEF3FD] text-[#1D4ED8] dark:border-sky-400 dark:bg-sky-950 dark:text-sky-300"
                        : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <span>{p.title}</span>
                    <ArrowForwardIcon sx={{ fontSize: 12 }} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8] dark:text-sky-300">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-[#1D4ED8] text-white">
                  <MedisysIcon name="storage" size={14} />
                </span>
                <span>Shared Across Every Step</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {patientJourneyData.sharedItems.map((item, idx) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E1E9F5] bg-[#F7FAFE] py-1.5 pr-3 pl-1.5 text-[12px] font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100"
                  >
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-md text-white ${
                        idx % 2 === 0 ? "bg-[#1D4ED8]" : "bg-[#0F766E]"
                      }`}
                    >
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
