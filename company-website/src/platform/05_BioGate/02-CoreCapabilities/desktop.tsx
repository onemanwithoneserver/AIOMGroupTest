import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { useAppStore } from "../../../components/store/useAppStore";
import { BioGateIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

const BIOGATE_SECTIONS = [
  { id: "biogate-capabilities", label: "Core Capabilities", accent: "#1D4ED8" },
  { id: "biogate-modules", label: "8 Command Modules", accent: "#0F766E" },
  { id: "biogate-ecosystem", label: "Connected Airports", accent: "#1D4ED8" },
  { id: "biogate-transform", label: "Transformation", accent: "#0F766E" },
] as const;

type CapTab = "capabilities" | "sensors";

export default function CoreCapabilitiesDesktop() {
  const reducedMotion = useReducedMotion();
  const setServicesSubNavActive = useAppStore((s) => s.setServicesSubNavActive);

  const [showSectionBar, setShowSectionBar] = useState(false);
  const [inViewSection, setInViewSection] = useState<string>("biogate-capabilities");
  const [activeTab, setActiveTab] = useState<CapTab>("capabilities");

  useEffect(() => {
    let rafId = 0;

    const evaluateBar = () => {
      rafId = 0;
      const heroEl = document.getElementById("biogate-hero");
      const endEl = document.getElementById("biogate-transform");
      if (!heroEl || !endEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();
      const active = heroRect.bottom <= 12 && endRect.bottom > 110;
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
    const els = BIOGATE_SECTIONS.map((s) => document.getElementById(s.id)).filter(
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

  const tabs: { id: CapTab; label: string; accent: string }[] = [
    { id: "capabilities", label: "6 Core Capabilities", accent: "#1D4ED8" },
    { id: "sensors", label: "Multi-Modal Sensor Fusion", accent: "#0F766E" },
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
                aria-label="BIOGATE sections"
                className="relative z-10 flex items-center gap-0.5 overflow-x-auto p-1"
              >
                {BIOGATE_SECTIONS.map((sec) => {
                  const isActive = inViewSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-[#0F172A]/80 hover:text-[#1D4ED8] dark:text-slate-200 dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="bioGateQuickNavPill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full shadow-sm"
                          style={{ backgroundColor: sec.accent }}
                        />
                      )}
                      {sec.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="biogate-capabilities"
        className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
      >
        <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[660px]">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                {coreCapabilitiesData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
                {coreCapabilitiesData.titleStart}
                <span className="text-[#1D4ED8]">
                  {coreCapabilitiesData.titleAccent}
                </span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
                {coreCapabilitiesData.subtitle}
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
                        layoutId="bioGateCapTab"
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
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "capabilities" ? (
              <motion.div
                key="capabilities"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="mt-8 grid grid-cols-3 gap-4"
              >
                {coreCapabilitiesData.capabilities.map((cap) => (
                  <div
                    key={cap.num}
                    className="flex flex-col rounded-xl border border-[#E1E9F5] bg-white p-5 transition-shadow hover:shadow-md dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs"
                        style={{ backgroundColor: cap.accent }}
                      >
                        <BioGateIcon name={cap.icon} size={20} />
                      </span>
                      <span
                        className="font-mono text-[12px] font-bold"
                        style={{ color: cap.accent }}
                      >
                        {cap.num}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[17px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569] dark:text-[var(--text-muted)]">
                      {cap.desc}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E1E9F5] bg-[#F7FAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] dark:border-[var(--border)] dark:bg-[var(--bg-soft)] dark:text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="sensors"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="mt-8 space-y-5"
              >
                <div className="grid grid-cols-3 gap-4">
                  {coreCapabilitiesData.sensors.map((sensor) => (
                    <div
                      key={sensor.name}
                      className="flex items-start gap-3.5 rounded-xl border border-[#E1E9F5] bg-white p-4 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]"
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                        style={{ backgroundColor: sensor.accent }}
                      >
                        <BioGateIcon name={sensor.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                          {sensor.name}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                          {sensor.signal}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Edge-to-Cloud Fusion Flow Strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1E293B] bg-[#0B172A] px-6 py-4 text-white">
                  <div className="text-[11px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
                    Edge-to-Cloud Screening Pipeline
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-bold">
                    {[
                      "6 Contactless Sensors",
                      "Edge AI Fusion",
                      "Real-Time Risk Score",
                      "Command & HL7 / FHIR Relay",
                    ].map((stage, idx) => (
                      <div key={stage} className="flex items-center gap-2">
                        <span
                          className={`rounded-md px-3 py-1 ${
                            idx === 1 || idx === 2
                              ? "bg-[#0F766E] text-white"
                              : "border border-white/15 bg-white/10 text-white"
                          }`}
                        >
                          {stage}
                        </span>
                        {idx < 3 && (
                          <ArrowForwardIcon sx={{ fontSize: 15 }} className="text-[#5EEAD4]" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
