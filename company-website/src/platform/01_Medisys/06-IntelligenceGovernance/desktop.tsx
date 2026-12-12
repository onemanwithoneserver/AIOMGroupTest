import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon } from "../shared";
import {
  goLiveData,
  governanceData,
  managementViewData,
} from "./data";

type GovTab = "analytics" | "governance" | "golive";

const GOV_TABS: { id: GovTab; label: string }[] = [
  { id: "analytics", label: "Daily Management View" },
  { id: "governance", label: "Security & Integration" },
  { id: "golive", label: "Phased Go-Live" },
];

export default function IntelligenceGovernanceDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<GovTab>("analytics");
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const chartW = 340;
  const chartH = 160;
  const padX = 28;
  const padY = 18;
  const maxVal = 10;

  const billingPoints = managementViewData.billingSeries.map((pt, i) => {
    const x =
      padX +
      (i / (managementViewData.billingSeries.length - 1)) *
        (chartW - padX * 2);
    const y = chartH - padY - (pt.billing / maxVal) * (chartH - padY * 2);
    return { x, y, ...pt };
  });

  const collectionPoints = managementViewData.billingSeries.map((pt, i) => {
    const x =
      padX +
      (i / (managementViewData.billingSeries.length - 1)) *
        (chartW - padX * 2);
    const y = chartH - padY - (pt.collections / maxVal) * (chartH - padY * 2);
    return { x, y, ...pt };
  });

  return (
    <section
      id="medisys-governance"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Animated Tab Switcher */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-[650px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              INTELLIGENCE · GOVERNANCE · DELIVERY
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              Visibility, Control &{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                Phased Go-Live
              </span>
            </h2>
            <p className="mt-2 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              Real-time hospital dashboards, role-based access governance, and a
              structured rollout plan.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Analytics, governance, and go-live views"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#DCE7F6] bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            {GOV_TABS.map((tab) => {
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
                      layoutId="govStudioTabPill"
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

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "analytics" && (
              <motion.div
                key="analytics"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
              >
                {/* 5 Clean White KPI Tiles */}
                <div className="grid grid-cols-5 gap-4">
                  {managementViewData.kpis.map((kpi, idx) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-[#E1E9F5] bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="grid h-9 w-9 place-items-center rounded-lg text-white shadow-2xs"
                          style={{
                            backgroundColor: idx % 2 === 0 ? "#1D4ED8" : "#0F766E",
                          }}
                        >
                          <MedisysIcon name={kpi.icon} size={18} />
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            idx % 2 === 0 ? "bg-[#1D4ED8]" : "bg-[#0F766E]"
                          }`}
                        />
                      </div>
                      <div className="mt-3 font-display text-[22px] font-extrabold leading-none text-[#0F172A] dark:text-white">
                        {kpi.value}
                      </div>
                      <div className="mt-1 text-[11.5px] font-medium text-[#64748B] dark:text-slate-400">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3-Column Analytics Cards */}
                <div className="mt-5 grid grid-cols-12 gap-5">
                  <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                        Daily billing vs collections (RM lakh)
                      </h3>
                      <div className="flex items-center gap-3 text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
                          Billing
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#0F766E]" />
                          Collections
                        </span>
                      </div>
                    </div>

                    <svg
                      viewBox={`0 0 ${chartW} ${chartH + 20}`}
                      className="mt-3 h-[196px] w-full overflow-visible"
                    >
                      {[2, 4, 6, 8, 10].map((v) => {
                        const y = chartH - padY - (v / maxVal) * (chartH - padY * 2);
                        return (
                          <g key={v}>
                            <line
                              x1={padX}
                              y1={y}
                              x2={chartW - padX}
                              y2={y}
                              stroke="#E5EEF8"
                              strokeWidth="1"
                            />
                            <text
                              x={padX - 8}
                              y={y + 3.5}
                              textAnchor="end"
                              className="fill-[#64748B] text-[9.5px]"
                            >
                              {v}
                            </text>
                          </g>
                        );
                      })}

                      <polyline
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="2.3"
                        points={billingPoints.map((p) => `${p.x},${p.y}`).join(" ")}
                      />
                      <polyline
                        fill="none"
                        stroke="#0F766E"
                        strokeWidth="2.3"
                        points={collectionPoints.map((p) => `${p.x},${p.y}`).join(" ")}
                      />

                      {billingPoints.map((bp, idx) => {
                        const cp = collectionPoints[idx];
                        const isHot = hoveredDay === idx;
                        return (
                          <g
                            key={bp.day}
                            onMouseEnter={() => setHoveredDay(idx)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className="cursor-pointer"
                          >
                            <circle
                              cx={bp.x}
                              cy={bp.y}
                              r={isHot ? 4.8 : 3.2}
                              fill="#1D4ED8"
                            />
                            <circle
                              cx={cp.x}
                              cy={cp.y}
                              r={isHot ? 4.8 : 3.2}
                              fill="#0F766E"
                            />
                            <text
                              x={bp.x}
                              y={chartH + 5}
                              textAnchor="middle"
                              className="fill-[#475569] text-[10px] font-semibold"
                            >
                              {bp.day}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-2 flex items-center justify-between rounded-lg bg-[#F7FAFE] px-3.5 py-2 text-[11.5px] text-[#475569] dark:bg-slate-800 dark:text-slate-300">
                      {hoveredDay !== null ? (
                        <>
                          <strong className="text-[#0F172A] dark:text-white">
                            {managementViewData.billingSeries[hoveredDay].day}
                          </strong>
                          <span>
                            Billing RM {managementViewData.billingSeries[hoveredDay].billing}L ·
                            Collections RM{" "}
                            {managementViewData.billingSeries[hoveredDay].collections}L
                          </span>
                        </>
                      ) : (
                        <span>Illustrative demo data · hover any day to inspect</span>
                      )}
                    </div>
                  </div>

                  <div className="col-span-4 rounded-2xl border border-[#E1E9F5] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                      Revenue by department, MTD (RM lakh)
                    </h3>
                    <div className="mt-4 space-y-2.5">
                      {managementViewData.departmentRevenue.map((item, i) => {
                        const pct = Math.round((item.value / 50) * 100);
                        return (
                          <div
                            key={item.dept}
                            className="grid grid-cols-[88px_1fr_36px] items-center gap-2.5"
                          >
                            <span className="truncate text-right text-[11.5px] font-semibold text-[#334155] dark:text-slate-300">
                              {item.dept}
                            </span>
                            <div className="h-4 overflow-hidden rounded-r bg-[#EEF3FD] dark:bg-slate-800">
                              <motion.div
                                initial={reducedMotion ? false : { width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.55, delay: i * 0.05 }}
                                className="h-full rounded-r bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
                              />
                            </div>
                            <span className="font-display text-[11.5px] font-extrabold text-[#0F766E] dark:text-teal-300">
                              {item.value.toFixed(1)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="col-span-3 flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    {managementViewData.highlights.map((h) => (
                      <div
                        key={h.title}
                        className="border-t border-[#E1E9F5] pt-2.5 first:border-t-0 first:pt-0 dark:border-slate-800"
                      >
                        <div className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                          {h.title}
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-[1.45] text-[#64748B] dark:text-slate-400">
                          {h.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "governance" && (
              <motion.div
                key="governance"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-[#E1E9F5] border-t-4 border-t-[#1D4ED8] bg-white p-7 dark:border-slate-800 dark:border-t-sky-400 dark:bg-slate-900">
                    <h3 className="font-display text-[19px] font-extrabold text-[#0F172A] dark:text-white">
                      {governanceData.coreControlsTitle}
                    </h3>
                    <p className="mt-1 text-[12.5px] font-semibold text-[#1D4ED8] dark:text-sky-300">
                      {governanceData.coreControlsSub}
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-5">
                      {governanceData.coreControls.map((item) => (
                        <div
                          key={item.title}
                          className="border-t border-[#E1E9F5] pt-3.5 dark:border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#1D4ED8] text-white">
                              <MedisysIcon name={item.icon} size={15} />
                            </span>
                            <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                              {item.title}
                            </div>
                          </div>
                          <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#475569] dark:text-slate-300">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E1E9F5] border-t-4 border-t-[#0F766E] bg-white p-7 dark:border-slate-800 dark:border-t-teal-400 dark:bg-slate-900">
                    <h3 className="font-display text-[19px] font-extrabold text-[#0F172A] dark:text-white">
                      {governanceData.integrationsTitle}
                    </h3>
                    <p className="mt-1 text-[12.5px] font-semibold text-[#0F766E] dark:text-teal-300">
                      {governanceData.integrationsSub}
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-5">
                      {governanceData.integrations.map((item) => (
                        <div
                          key={item.title}
                          className="border-t border-[#E1E9F5] pt-3.5 dark:border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0F766E] text-white">
                              <MedisysIcon name={item.icon} size={15} />
                            </span>
                            <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                              {item.title}
                            </div>
                          </div>
                          <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#475569] dark:text-slate-300">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[12px] text-[#64748B] dark:text-slate-400">
                  {governanceData.disclaimer}
                </p>
              </motion.div>
            )}

            {activeTab === "golive" && (
              <motion.div
                key="golive"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
              >
                <div className="overflow-hidden rounded-2xl border border-[#E1E9F5] bg-white dark:border-slate-800 dark:bg-slate-900">
                  <div className="grid grid-cols-[300px_repeat(6,1fr)] border-b border-[#E1E9F5] bg-[#F7FAFE] dark:border-slate-800 dark:bg-slate-900">
                    <div className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      Workstream
                    </div>
                    {goLiveData.phases.map((phase, idx) => (
                      <div
                        key={phase.label}
                        className="flex items-center justify-center gap-2 border-l border-[#E1E9F5] px-2 py-3 font-display text-[12.5px] font-bold text-[#0F172A] dark:border-slate-800 dark:text-white"
                      >
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-md text-white ${
                            idx % 2 === 0 ? "bg-[#1D4ED8]" : "bg-[#0F766E]"
                          }`}
                        >
                          <MedisysIcon name={phase.icon} size={14} />
                        </span>
                        <span>{phase.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="divide-y divide-[#EDF3FA] dark:divide-slate-800">
                    {goLiveData.rows.map((row, idx) => {
                      const leftPct = (row.startCol / 6) * 100;
                      const widthPct = Math.min((row.span / 6) * 100, 100 - leftPct);
                      return (
                        <div
                          key={row.num}
                          className="grid grid-cols-[300px_1fr] items-center"
                        >
                          <div className="flex items-center gap-3 px-5 py-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#EEF3FD] font-display text-[11px] font-extrabold text-[#1D4ED8] dark:bg-sky-950 dark:text-sky-300">
                              {row.num}
                            </span>
                            <span className="text-[12.5px] font-semibold text-[#0F172A] dark:text-slate-100">
                              {row.label}
                            </span>
                          </div>
                          <div className="relative h-full min-h-[46px] border-l border-[#E1E9F5] dark:border-slate-800">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 grid grid-cols-6 divide-x divide-dashed divide-[#E5EEF8] dark:divide-slate-800"
                            >
                              <div />
                              <div />
                              <div />
                              <div />
                              <div />
                              <div />
                            </div>
                            <motion.div
                              initial={reducedMotion ? false : { scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.45, delay: idx * 0.05 }}
                              style={{
                                left: `${leftPct}%`,
                                width: `${widthPct}%`,
                                transformOrigin: "left",
                              }}
                              className="absolute top-1/2 -translate-y-1/2 px-2"
                            >
                              <div
                                className={`h-4 rounded-full ${
                                  row.tone === "navy"
                                    ? "bg-[#0B2545] dark:bg-sky-400"
                                    : "bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
                                }`}
                              />
                            </motion.div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E1E9F5] bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-[12px] font-bold text-[#0F172A] dark:text-white">
                      Scope inputs:
                    </span>
                    {goLiveData.confirmItems.map((item) => (
                      <span
                        key={item.label}
                        className="rounded-md bg-[#F7FAFE] px-2.5 py-1 text-[11.5px] font-semibold text-[#334155] dark:bg-slate-800 dark:text-slate-200"
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#0F766E] dark:text-teal-300">
                    Indicative — finalised during discovery
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
