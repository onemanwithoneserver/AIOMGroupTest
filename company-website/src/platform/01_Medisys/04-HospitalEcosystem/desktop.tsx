import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon } from "../shared";
import {
  coordinatedWorkflowsData,
  hospitalHubData,
  pulseNexVisionData,
  type HospitalEcosystemProps,
} from "./data";

type EcosystemTab = "hub" | "suite";

export default function HospitalEcosystemDesktop({
  onNavigate,
}: HospitalEcosystemProps) {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<EcosystemTab>("hub");
  const [activeModId, setActiveModId] = useState<string>("reg");

  const allModules = [
    ...hospitalHubData.leftModules,
    ...hospitalHubData.rightModules,
  ];
  const activeMod =
    allModules.find((m) => m.id === activeModId) ?? hospitalHubData.leftModules[0];

  return (
    <section
      id="medisys-ecosystem"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Animated Mode Switcher */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-[660px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              MEDISYS™ ARCHITECTURE
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              One Connected{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                Hospital Platform
              </span>
            </h2>
            <p className="mt-2 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              Ten core hospital modules anchored to a unified patient record,
              interoperable across the PulseNeX suite.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Platform architecture views"
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE7F6] bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            {([
              { id: "hub", label: "10-Module Hub" },
              { id: "suite", label: "PulseNeX 4-Product Suite" },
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
                      layoutId="ecosystemTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] shadow-xs"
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
            {activeTab === "hub" ? (
              <motion.div
                key="hub"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
              >
                <div className="relative grid grid-cols-[minmax(0,1fr)_310px_minmax(0,1fr)] items-center gap-6">
                  {/* Animated SVG Connector Beams */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1200 410"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {[42, 124, 205, 286, 368].map((y, idx) => {
                      const leftMod = hospitalHubData.leftModules[idx];
                      const rightMod = hospitalHubData.rightModules[idx];
                      const leftActive = activeModId === leftMod.id;
                      const rightActive = activeModId === rightMod.id;
                      return (
                        <g key={y}>
                          <path
                            d={`M395,${y} C448,${y} 458,205 500,205`}
                            fill="none"
                            stroke={leftActive ? "#1D4ED8" : "#CBD9EC"}
                            strokeWidth={leftActive ? "2.4" : "1.35"}
                            strokeDasharray={leftActive ? "none" : "4 5"}
                          />
                          <circle
                            cx="395"
                            cy={y}
                            r={leftActive ? "5" : "3.5"}
                            fill={leftActive ? "#1D4ED8" : "#94A3B8"}
                          />
                          <path
                            d={`M805,${y} C752,${y} 742,205 700,205`}
                            fill="none"
                            stroke={rightActive ? "#0F766E" : "#CBD9EC"}
                            strokeWidth={rightActive ? "2.4" : "1.35"}
                            strokeDasharray={rightActive ? "none" : "4 5"}
                          />
                          <circle
                            cx="805"
                            cy={y}
                            r={rightActive ? "5" : "3.5"}
                            fill={rightActive ? "#0F766E" : "#94A3B8"}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Left 5 Clinical Modules */}
                  <div className="relative z-10 space-y-2.5">
                    {hospitalHubData.leftModules.map((mod) => {
                      const isSelected = activeModId === mod.id;
                      return (
                        <motion.button
                          key={mod.id}
                          type="button"
                          onMouseEnter={() => setActiveModId(mod.id)}
                          onClick={() => setActiveModId(mod.id)}
                          whileHover={reducedMotion ? undefined : { x: 4 }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                            isSelected
                              ? "border-[#1D4ED8] bg-white shadow-[0_12px_26px_-14px_rgba(29,78,216,0.32)] dark:border-sky-400 dark:bg-slate-900"
                              : "border-[#E1E9F5] bg-white/85 hover:border-[#CBD5E1] dark:border-slate-800 dark:bg-slate-900/75"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg font-display text-[11.5px] font-extrabold ${
                                isSelected
                                  ? "bg-[#1D4ED8] text-white"
                                  : "bg-[#EEF3FD] text-[#1D4ED8] dark:bg-sky-950 dark:text-sky-300"
                              }`}
                            >
                              {mod.num}
                            </span>
                            <span className="truncate font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                              {mod.title}
                            </span>
                          </div>
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#1D4ED8] text-white shadow-2xs">
                            <MedisysIcon name={mod.icon} size={16} />
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Center Orbital Hospital Hub */}
                  <div className="relative z-10 flex flex-col items-center justify-center">
                    <div className="relative grid h-[276px] w-[276px] place-items-center">
                      <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 276 276"
                        animate={reducedMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <circle
                          cx="138"
                          cy="138"
                          r="132"
                          fill="none"
                          stroke="#CBD9EC"
                          strokeWidth="1.5"
                          strokeDasharray="6 6"
                        />
                        <path
                          d="M138,14 A124,124 0 0,0 138,262"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M138,14 A124,124 0 0,1 138,262"
                          fill="none"
                          stroke="#0F766E"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </motion.svg>

                      <div className="relative h-[228px] w-[228px] overflow-hidden rounded-full border-4 border-white shadow-[0_24px_48px_-14px_rgba(15,23,42,0.38)] dark:border-slate-900">
                        <img
                          src={assetUrl(hospitalHubData.hubImage)}
                          alt="MEDISYS Unified Hospital Platform Hub"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,37,69,0.12)_0%,rgba(11,37,69,0.9)_70%,#0B2545_100%)]" />
                        <div className="absolute inset-x-0 bottom-6 px-4 text-center text-white">
                          <div className="font-display text-[21px] font-black tracking-tight">
                            MEDISYS™
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right 5 Operational Modules */}
                  <div className="relative z-10 space-y-2.5">
                    {hospitalHubData.rightModules.map((mod) => {
                      const isSelected = activeModId === mod.id;
                      return (
                        <motion.button
                          key={mod.id}
                          type="button"
                          onMouseEnter={() => setActiveModId(mod.id)}
                          onClick={() => setActiveModId(mod.id)}
                          whileHover={reducedMotion ? undefined : { x: -4 }}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                            isSelected
                              ? "border-[#0F766E] bg-white shadow-[0_12px_26px_-14px_rgba(15,118,110,0.3)] dark:border-teal-400 dark:bg-slate-900"
                              : "border-[#E1E9F5] bg-white/85 hover:border-[#CBD5E1] dark:border-slate-800 dark:bg-slate-900/75"
                          }`}
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#0F766E] text-white shadow-2xs">
                            <MedisysIcon name={mod.icon} size={16} />
                          </span>
                          <span className="min-w-0 flex-1 truncate font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                            {mod.title}
                          </span>
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg font-display text-[11.5px] font-extrabold ${
                              isSelected
                                ? "bg-[#0F766E] text-white"
                                : "bg-[#EAF8F7] text-[#0F766E] dark:bg-teal-950 dark:text-teal-300"
                            }`}
                          >
                            {mod.num}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Active Module Detail Strip */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E1E9F5] bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#1D4ED8] text-white shadow-2xs">
                      <MedisysIcon name={activeMod.icon} size={19} />
                    </span>
                    <div>
                      <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                        {activeMod.num} · {activeMod.title}
                      </span>
                      <span className="mx-2 text-[#CBD5E1]">|</span>
                      <span className="text-[13.5px] text-[#475569] dark:text-slate-300">
                        {activeMod.detail}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F766E] dark:text-teal-300">
                    Synced Across 6 Care Stages
                  </span>
                </div>

                {/* Compact 6-Stage Coordinated Flow Bar */}
                <div className="mt-4 grid grid-cols-6 gap-2.5">
                  {coordinatedWorkflowsData.stages.map((st, idx) => (
                    <div
                      key={st.num}
                      className="relative flex items-center gap-2 rounded-xl border border-[#E1E9F5] bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/75"
                    >
                      <span className="font-display text-[11px] font-extrabold text-[#1D4ED8] dark:text-sky-400">
                        {st.num}
                      </span>
                      <span className="truncate font-display text-[12px] font-bold text-[#0F172A] dark:text-white">
                        {st.title}
                      </span>
                      {idx < coordinatedWorkflowsData.stages.length - 1 && (
                        <ArrowForwardIcon
                          sx={{ fontSize: 13 }}
                          className="ml-auto shrink-0 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="suite"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
              >
                <div className="grid grid-cols-4 gap-5">
                  {pulseNexVisionData.products.map((prod) => (
                    <motion.div
                      key={prod.id}
                      whileHover={reducedMotion ? undefined : { y: -3 }}
                      onClick={() => {
                        if (prod.id === "lata" || prod.id === "easydoc") {
                          document
                            .getElementById("medisys-extensions")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        } else if (prod.id === "clinicpro" && onNavigate) {
                          onNavigate("clinicpro");
                        }
                      }}
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-5 transition-shadow hover:shadow-md dark:bg-slate-900 ${
                        prod.featured
                          ? "border-[#1D4ED8] ring-1 ring-[#1D4ED8]/20 dark:border-sky-400"
                          : "border-[#E1E9F5] dark:border-slate-800"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <span
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-xs"
                            style={{ backgroundColor: prod.color }}
                          >
                            <MedisysIcon name={prod.icon} size={20} />
                          </span>
                          <div>
                            <h3 className="font-display text-[15.5px] font-extrabold text-[#0F172A] dark:text-white">
                              {prod.name}
                            </h3>
                            <div className="text-[11.5px] font-semibold text-[#0F766E] dark:text-teal-300">
                              {prod.role}
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-[12.5px] leading-[1.55] text-[#475569] dark:text-slate-300">
                          {prod.description}
                        </p>

                        <div className="mt-3.5 overflow-hidden rounded-xl border border-[#E1E9F5] dark:border-slate-800">
                          <img
                            src={assetUrl(prod.image)}
                            alt={prod.name}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {prod.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[#F7FAFE] px-2.5 py-1 text-[11px] font-semibold text-[#334155] dark:bg-slate-800 dark:text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[linear-gradient(90deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] px-7 py-4 text-white shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0F766E] text-white">
                      <MedisysIcon name="hub" size={18} />
                    </span>
                    <span className="font-display text-[15.5px] font-extrabold">
                      PulseNeX Healthcare Platform
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-slate-200">
                    {pulseNexVisionData.foundationPillars.map((pillar, i) => (
                      <span key={pillar} className="inline-flex items-center gap-4">
                        {i > 0 && <span className="text-white/30">|</span>}
                        <span>{pillar}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
