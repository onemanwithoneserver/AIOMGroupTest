import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  MedisysIcon,
  MedisysIconBadge,
  MedisysSegmentedTabs,
} from "../shared";
import {
  diagnosticsData,
  specialtiesData,
  traceabilityData,
} from "./data";

type ClinicalTab = "specialties" | "diagnostics" | "traceability";

const CLINICAL_TABS: readonly { id: ClinicalTab; label: string }[] = [
  { id: "specialties", label: "Hospital Specialties" },
  { id: "diagnostics", label: "Diagnostics Pipeline" },
  { id: "traceability", label: "Lab, Pharmacy & Inventory" },
];

export default function ClinicalWorkflowsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ClinicalTab>("specialties");
  const [diagIdx, setDiagIdx] = useState(0);
  const [diagPaused, setDiagPaused] = useState(false);

  useEffect(() => {
    if (activeTab !== "diagnostics" || reducedMotion || diagPaused) return;
    const id = window.setInterval(() => {
      setDiagIdx((prev) => (prev + 1) % diagnosticsData.steps.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [activeTab, diagPaused, reducedMotion]);

  const activeDiagStep = diagnosticsData.steps[diagIdx] ?? diagnosticsData.steps[0];

  return (
    <section
      id="medisys-workflows"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Spring Segmented Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
              <MedicalServicesOutlinedIcon
                sx={{ fontSize: 15, color: "#0F766E" }}
                aria-hidden="true"
              />
              <span>{specialtiesData.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {specialtiesData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {specialtiesData.titleAccent}
              </span>
            </h2>
          </div>

          <MedisysSegmentedTabs
            tabs={CLINICAL_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="medisysClinicalTabPill"
            ariaLabel="Clinical workflow views"
          />
        </div>

        <div id="medisys-clinical-content" className="mt-10">
          <AnimatePresence mode="wait">
            {activeTab === "specialties" && (
              <motion.div
                key="specialties"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-4 gap-5">
                  {specialtiesData.cards.map((card, i) =>
                    card.highlight ? (
                      <motion.div
                        key={card.title}
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={reducedMotion ? undefined : { y: -4 }}
                        transition={{ duration: 0.3, delay: i * 0.04 }}
                        className="relative flex flex-col justify-between overflow-hidden rounded-[14px] bg-[linear-gradient(145deg,#0B2545_0%,#123C69_55%,#0F766E_100%)] p-6 text-white shadow-[0_16px_38px_-14px_rgba(11,37,69,0.55)]"
                      >
                        <div>
                          <MedisysIconBadge icon={card.icon} color="#0F766E" size="lg" />
                          <h3 className="mt-4 font-display text-[17.5px] font-bold text-white">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-[13px] leading-[1.62] text-sky-100/90">
                            {card.description}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
                          <span className="h-2 w-2 rounded-full bg-[#5EEAD4]" />
                          Role-Based Access
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={card.title}
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={reducedMotion ? undefined : { y: -4 }}
                        transition={{
                          opacity: { duration: 0.3, delay: i * 0.035 },
                          y: { type: "spring", stiffness: 320, damping: 24 },
                        }}
                        className="group flex flex-col rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                        style={{ borderColor: `${card.accent}38` }}
                      >
                        <div className="flex items-center gap-3">
                          <MedisysIconBadge icon={card.icon} color={card.accent} size="md" />
                          <h3 className="font-display text-[15.5px] font-bold leading-snug text-[#0F172A] dark:text-white">
                            {card.title}
                          </h3>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-4 block h-[2px] w-7 rounded-full transition-all duration-300 group-hover:w-12"
                          style={{ backgroundColor: `${card.accent}88` }}
                        />
                        <p className="mt-2.5 text-[13px] leading-[1.64] text-[#475569] dark:text-slate-300">
                          {card.description}
                        </p>
                      </motion.div>
                    )
                  )}
                </div>

                <p className="mt-5 text-[12px] text-[#64748B] dark:text-slate-400">
                  {specialtiesData.footerNote}
                </p>
              </motion.div>
            )}

            {activeTab === "diagnostics" && (
              <motion.div
                key="diagnostics"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setDiagPaused(true)}
                onMouseLeave={() => setDiagPaused(false)}
                className="rounded-[16px] bg-[var(--bg-subtle)] p-8 shadow-[0_12px_34px_-14px_rgba(15,23,42,0.08)]"
              >
                <div className="grid grid-cols-12 items-center gap-10">
                  <div className="col-span-5">
                    <div className="overflow-hidden rounded-[14px] bg-[var(--surface-solid)] p-2 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)]">
                      <img
                        src={assetUrl(diagnosticsData.heroImage)}
                        alt={diagnosticsData.heroAlt}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-[10px] object-cover"
                      />
                      <div className="mt-2.5 flex items-center justify-between gap-3 rounded-[8px] bg-[var(--bg-subtle)] px-3.5 py-2.5">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <MedisysIconBadge
                            icon={activeDiagStep.icon}
                            color={activeDiagStep.accent}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                              0{diagIdx + 1} · {activeDiagStep.label}
                            </div>
                            <div className="truncate text-[11px] text-[#475569] dark:text-slate-300">
                              {activeDiagStep.detail}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-7">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
                      <BiotechOutlinedIcon
                        sx={{ fontSize: 14, color: "#0369A1" }}
                        aria-hidden="true"
                      />
                      <span>{diagnosticsData.eyebrow}</span>
                    </span>
                    <h3 className="mt-2 font-display text-[28px] font-extrabold leading-tight text-[#0F172A] dark:text-white">
                      {diagnosticsData.titleLead}{" "}
                      <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                        {diagnosticsData.titleAccent}
                      </span>
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569] dark:text-slate-300">
                      {diagnosticsData.subtitle}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3.5">
                      {diagnosticsData.steps.map((step, idx) => {
                        const isActive = idx === diagIdx;
                        return (
                          <motion.button
                            key={step.label}
                            type="button"
                            onMouseEnter={() => setDiagIdx(idx)}
                            onClick={() => setDiagIdx(idx)}
                            whileHover={reducedMotion ? undefined : { y: -2 }}
                            className="relative flex cursor-pointer items-center gap-3 rounded-[12px] bg-[var(--surface-solid)] p-3.5 text-left transition-shadow"
                            style={{
                              boxShadow: isActive
                                ? `0 12px 26px -10px ${step.accent}48, 0 0 0 2px ${step.accent}`
                                : "0 4px 14px -4px rgba(15,23,42,0.08)",
                            }}
                          >
                            <MedisysIconBadge icon={step.icon} color={step.accent} size="sm" />
                            <div className="min-w-0">
                              <div
                                className="font-mono text-[10px] font-extrabold"
                                style={{ color: step.accent }}
                              >
                                STEP 0{idx + 1}
                              </div>
                              <div className="truncate font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                                {step.label}
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                      {diagnosticsData.footerTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--surface-solid)] px-3 py-1 text-[11.5px] font-semibold text-[#334155] shadow-2xs dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "traceability" && (
              <motion.div
                key="traceability"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-3 gap-6">
                  {traceabilityData.columns.map((col, colIdx) => (
                    <motion.div
                      key={col.num}
                      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32, delay: colIdx * 0.06 }}
                      className="flex flex-col overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                      style={{ borderColor: `${col.accent}38` }}
                    >
                      <div className="relative h-[92px] overflow-hidden p-4 text-white">
                        <img
                          src={assetUrl(col.image)}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                        />
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: `linear-gradient(115deg, rgba(11,37,69,0.92) 0%, ${col.accent}E8 100%)`,
                          }}
                        />
                        <div className="relative z-10 flex items-center gap-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/18 backdrop-blur-xs">
                            <MedisysIcon name={col.icon} size={20} />
                          </span>
                          <div>
                            <div className="font-display text-[17px] font-bold leading-tight">
                              {col.title}
                            </div>
                            <div className="text-[11.5px] text-white/85">
                              {col.subtitle}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 divide-y divide-[var(--border)] px-4 py-1.5">
                        {col.rows.map((row) => (
                          <div
                            key={row.title}
                            className="flex items-start gap-3 py-3"
                          >
                            <MedisysIconBadge
                              icon={row.icon}
                              color={row.advanced ? "#0F766E" : col.accent}
                              size="sm"
                              className="mt-0.5"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                                  {row.title}
                                </span>
                                {row.advanced && (
                                  <span className="rounded-full bg-[#0F766E]/12 px-2 py-0.5 text-[9.5px] font-bold text-[#0F766E] dark:bg-teal-950 dark:text-teal-300">
                                    Optional
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 text-[11.5px] text-[#475569] dark:text-slate-300">
                                {row.detail}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Animated 5-Step Process Ribbon */}
                <div className="mt-6 grid grid-cols-5 items-center gap-2 rounded-[14px] bg-[var(--bg-subtle)] px-5 py-4 shadow-xs">
                  {traceabilityData.ribbon.map((item, idx) => (
                    <div key={item.num} className="relative flex items-center gap-2.5 pr-4">
                      {idx < traceabilityData.ribbon.length - 1 && (
                        <ChevronRightIcon
                          sx={{ fontSize: 18 }}
                          className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#1D4ED8,#0F766E)] font-mono text-[10.5px] font-bold text-white shadow-2xs">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                          {item.title}
                        </div>
                        <div className="truncate text-[10.5px] text-[#475569] dark:text-slate-300">
                          {item.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#475569] dark:text-slate-300">
                  <span>
                    <strong className="text-[#0F172A] dark:text-white">Outcome:</strong>{" "}
                    {traceabilityData.outcomeNote}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F766E] dark:text-teal-300">
                    <ArrowForwardIcon sx={{ fontSize: 13 }} aria-hidden="true" />
                    {traceabilityData.advancedNote}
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
