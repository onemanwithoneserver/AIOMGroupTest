import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  MedisysIcon,
  MedisysIconBadge,
  MedisysSegmentedTabs,
} from "../shared";
import {
  coordinatedWorkflowsData,
  hospitalHubData,
  pulseNexVisionData,
  type HospitalEcosystemProps,
} from "./data";

type EcosystemTab = "hub" | "suite";

const ECO_TABS: readonly { id: EcosystemTab; label: string }[] = [
  { id: "hub", label: "10-Module Hub" },
  { id: "suite", label: "PulseNeX 4-Product Suite" },
];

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
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Spring Segmented Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
              <HubOutlinedIcon
                sx={{ fontSize: 15, color: "#0369A1" }}
                aria-hidden="true"
              />
              <span>{hospitalHubData.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {hospitalHubData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {hospitalHubData.titleAccent}
              </span>
            </h2>
          </div>

          <MedisysSegmentedTabs
            tabs={ECO_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="medisysEcosystemTabPill"
            ariaLabel="Platform architecture views"
          />
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeTab === "hub" ? (
              <motion.div
                key="hub"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative grid grid-cols-[minmax(0,1fr)_316px_minmax(0,1fr)] items-center gap-6">
                  {/* Animated SVG Bezier Connector Beams */}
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
                          <motion.path
                            d={`M395,${y} C448,${y} 458,205 500,205`}
                            fill="none"
                            animate={{
                              stroke: leftActive ? leftMod.accent : "#CBD5E1",
                              strokeWidth: leftActive ? 2.6 : 1.3,
                              strokeOpacity: leftActive ? 0.9 : 0.45,
                            }}
                            transition={{ duration: 0.3 }}
                            strokeDasharray={leftActive ? undefined : "4 5"}
                          />
                          <circle
                            cx="395"
                            cy={y}
                            r={leftActive ? "5" : "3.2"}
                            fill={leftActive ? leftMod.accent : "#94A3B8"}
                          />
                          {leftActive && !reducedMotion && (
                            <motion.circle
                              r="4.2"
                              fill={leftMod.accent}
                              animate={{
                                cx: [395, 448, 500],
                                cy: [y, (y + 205) / 2, 205],
                                opacity: [0.2, 1, 0.2],
                              }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                            />
                          )}

                          <motion.path
                            d={`M805,${y} C752,${y} 742,205 700,205`}
                            fill="none"
                            animate={{
                              stroke: rightActive ? rightMod.accent : "#CBD5E1",
                              strokeWidth: rightActive ? 2.6 : 1.3,
                              strokeOpacity: rightActive ? 0.9 : 0.45,
                            }}
                            transition={{ duration: 0.3 }}
                            strokeDasharray={rightActive ? undefined : "4 5"}
                          />
                          <circle
                            cx="805"
                            cy={y}
                            r={rightActive ? "5" : "3.2"}
                            fill={rightActive ? rightMod.accent : "#94A3B8"}
                          />
                          {rightActive && !reducedMotion && (
                            <motion.circle
                              r="4.2"
                              fill={rightMod.accent}
                              animate={{
                                cx: [805, 752, 700],
                                cy: [y, (y + 205) / 2, 205],
                                opacity: [0.2, 1, 0.2],
                              }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                            />
                          )}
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
                          whileHover={reducedMotion ? undefined : { x: 3 }}
                          transition={{ type: "spring", stiffness: 360, damping: 24 }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] bg-[var(--surface-solid)] px-4 py-3 text-left transition-shadow"
                          style={{
                            boxShadow: isSelected
                              ? `0 12px 26px -10px ${mod.accent}42, 0 0 0 1.8px ${mod.accent}`
                              : "0 4px 14px -4px rgba(15,23,42,0.08)",
                          }}
                        >
                          <MedisysIconBadge icon={mod.icon} color={mod.accent} size="sm" />
                          <span className="min-w-0 flex-1 truncate font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                            {mod.title}
                          </span>
                          <span
                            className="shrink-0 font-mono text-[10.5px] font-extrabold"
                            style={{ color: isSelected ? mod.accent : "#94A3B8" }}
                          >
                            {mod.num}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Center Orbital Hospital Hub */}
                  <div className="relative z-10 flex flex-col items-center justify-center">
                    <div className="relative grid h-[278px] w-[278px] place-items-center">
                      <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 278 278"
                        animate={reducedMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <circle
                          cx="139"
                          cy="139"
                          r="133"
                          fill="none"
                          stroke="#94A3B8"
                          strokeOpacity="0.3"
                          strokeWidth="1.5"
                          strokeDasharray="6 6"
                        />
                        <path
                          d="M139,14 A125,125 0 0,0 139,264"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M139,14 A125,125 0 0,1 139,264"
                          fill="none"
                          stroke="#0F766E"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </motion.svg>

                      <div
                        className="relative h-[228px] w-[228px] overflow-hidden rounded-full border-4 border-[var(--surface-solid)] shadow-[0_24px_48px_-14px_rgba(15,23,42,0.42)] transition-shadow duration-300"
                        style={{
                          boxShadow: `0 22px 46px -14px ${activeMod.accent}55`,
                        }}
                      >
                        <img
                          src={assetUrl(hospitalHubData.hubImage)}
                          alt="MEDISYS Unified Hospital Platform Hub"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,37,69,0.12)_0%,rgba(11,37,69,0.88)_68%,#0B2545_100%)]" />
                        <div className="absolute inset-x-0 bottom-6 px-4 text-center text-white">
                          <div className="font-display text-[21px] font-extrabold tracking-tight">
                            MEDISYS™
                          </div>
                          <div className="mt-0.5 text-[10.5px] font-semibold text-sky-200">
                            10 Integrated Modules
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
                          whileHover={reducedMotion ? undefined : { x: -3 }}
                          transition={{ type: "spring", stiffness: 360, damping: 24 }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] bg-[var(--surface-solid)] px-4 py-3 text-left transition-shadow"
                          style={{
                            boxShadow: isSelected
                              ? `0 12px 26px -10px ${mod.accent}42, 0 0 0 1.8px ${mod.accent}`
                              : "0 4px 14px -4px rgba(15,23,42,0.08)",
                          }}
                        >
                          <MedisysIconBadge icon={mod.icon} color={mod.accent} size="sm" />
                          <span className="min-w-0 flex-1 truncate font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                            {mod.title}
                          </span>
                          <span
                            className="shrink-0 font-mono text-[10.5px] font-extrabold"
                            style={{ color: isSelected ? mod.accent : "#94A3B8" }}
                          >
                            {mod.num}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Active Module Detail Strip */}
                <div
                  className="mt-7 rounded-[14px] border bg-[var(--surface-solid)] px-6 py-4 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-colors duration-300 dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                  style={{ borderColor: `${activeMod.accent}38` }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMod.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <MedisysIconBadge icon={activeMod.icon} color={activeMod.accent} size="md" />
                        <div>
                          <span className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                            {activeMod.num} · {activeMod.title}
                          </span>
                          <p className="text-[13px] text-[#475569] dark:text-slate-300">
                            {activeMod.detail}
                          </p>
                        </div>
                      </div>
                      <span
                        className="rounded-full px-3 py-1 text-[11.5px] font-bold text-white"
                        style={{ backgroundColor: activeMod.accent }}
                      >
                        Synced Across 6 Care Stages
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Compact 6-Stage Coordinated Flow Bar */}
                <div className="mt-4 grid grid-cols-6 gap-2.5">
                  {coordinatedWorkflowsData.stages.map((st, idx) => (
                    <div
                      key={st.num}
                      className="flex items-center gap-2 rounded-[10px] bg-[var(--surface-solid)] px-3 py-2.5 shadow-[0_4px_12px_-4px_rgba(15,23,42,0.07)]"
                    >
                      <span
                        className="font-mono text-[11px] font-extrabold"
                        style={{ color: st.color }}
                      >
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
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-4 gap-5">
                  {pulseNexVisionData.products.map((prod, idx) => (
                    <motion.div
                      key={prod.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.05 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      onClick={() => {
                        if (prod.id === "lata" || prod.id === "easydoc") {
                          document
                            .getElementById("medisys-extensions")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        } else if (prod.id === "clinicpro" && onNavigate) {
                          onNavigate("clinicpro");
                        }
                      }}
                      className="group flex cursor-pointer flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                      style={{
                        borderColor: `${prod.color}38`,
                      }}
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <MedisysIconBadge icon={prod.icon} color={prod.color} size="md" />
                          <div>
                            <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                              {prod.name}
                            </h3>
                            <div
                              className="text-[11.5px] font-semibold"
                              style={{ color: prod.color }}
                            >
                              {prod.role}
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-[12.5px] leading-[1.6] text-[#475569] dark:text-slate-300">
                          {prod.description}
                        </p>

                        <div className="mt-3.5 overflow-hidden rounded-[10px]">
                          <img
                            src={assetUrl(prod.image)}
                            alt={prod.name}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {prod.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-[linear-gradient(90deg,#0B2545_0%,#123C69_50%,#0F766E_100%)] px-7 py-4 text-white shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-white/15 text-white">
                      <MedisysIcon name="hub" size={18} />
                    </span>
                    <span className="font-display text-[15.5px] font-bold">
                      PulseNeX Healthcare Platform
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-sky-100">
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
