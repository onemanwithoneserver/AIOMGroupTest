import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon } from "../shared";
import {
  diagnosticsData,
  specialtiesData,
  traceabilityData,
} from "./data";

type ClinicalTab = "specialties" | "diagnostics" | "traceability";

const CLINICAL_TABS: { id: ClinicalTab; label: string }[] = [
  { id: "specialties", label: "Hospital Specialties" },
  { id: "diagnostics", label: "Diagnostics Pipeline" },
  { id: "traceability", label: "Lab, Pharmacy & Inventory" },
];

export default function ClinicalWorkflowsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ClinicalTab>("specialties");

  return (
    <section
      id="medisys-workflows"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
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
          <div className="max-w-[640px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              CLINICAL OPERATIONS
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              Department Workflows,{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                Built to Connect
              </span>
            </h2>
            <p className="mt-2 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              Switch views to inspect specialty workflows, diagnostic turnarounds,
              and order-to-bill stock traceability.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Clinical workflow views"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#DCE7F6] bg-[#F7FAFE] p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {CLINICAL_TABS.map((tab) => {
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
                      layoutId="clinicalOpsTabPill"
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
            {activeTab === "specialties" && (
              <motion.div
                key="specialties"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
              >
                <div className="grid grid-cols-4 gap-5">
                  {specialtiesData.cards.map((card, i) =>
                    card.highlight ? (
                      <div
                        key={card.title}
                        className="flex flex-col justify-between rounded-2xl bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_58%,#0F766E_100%)] p-6 text-white shadow-md"
                      >
                        <div>
                          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0F766E] text-white shadow-sm">
                            <MedisysIcon name={card.icon} size={21} />
                          </span>
                          <h3 className="mt-4 font-display text-[17.5px] font-extrabold text-white">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-[13px] leading-[1.6] text-slate-200">
                            {card.description}
                          </p>
                        </div>
                        <div className="mt-4 border-t border-white/15 pt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
                          Role-Based Access
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        key={card.title}
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.03 }}
                        className="group rounded-2xl border border-[#E1E9F5] bg-white p-6 transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-xs ${
                              i % 2 === 0 ? "bg-[#1D4ED8]" : "bg-[#0F766E]"
                            }`}
                          >
                            <MedisysIcon name={card.icon} size={20} />
                          </span>
                          <h3 className="font-display text-[15.5px] font-bold leading-snug text-[#0F172A] dark:text-white">
                            {card.title}
                          </h3>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-4 block h-[2px] w-6 rounded-full bg-[#1D4ED8]/60 transition-all duration-200 group-hover:w-10 group-hover:bg-[#0F766E]"
                        />
                        <p className="mt-2.5 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                          {card.description}
                        </p>
                      </motion.div>
                    )
                  )}
                </div>

                <p className="mt-5 text-[12px] text-[#64748B] dark:text-slate-400">
                  Workflow examples — specialty-specific clinical functionality is
                  validated during discovery.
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
                transition={{ duration: 0.26 }}
                className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-8 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="grid grid-cols-12 items-center gap-10">
                  <div className="col-span-5">
                    <div className="overflow-hidden rounded-2xl border border-[#DCE7F6] bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                      <img
                        src={assetUrl(diagnosticsData.heroImage)}
                        alt={diagnosticsData.heroAlt}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-xl object-cover"
                      />
                    </div>
                  </div>

                  <div className="col-span-7">
                    <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                      {diagnosticsData.eyebrow}
                    </div>
                    <h3 className="mt-2 font-display text-[28px] font-extrabold leading-tight text-[#0F172A] dark:text-white">
                      {diagnosticsData.titleLead}{" "}
                      <span className="text-[#0F766E] dark:text-teal-300">
                        {diagnosticsData.titleAccent}
                      </span>
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569] dark:text-slate-300">
                      {diagnosticsData.subtitle}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {diagnosticsData.steps.map((step, idx) => {
                        const isFinal = step.tone === "teal";
                        return (
                          <motion.div
                            key={step.label}
                            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: idx * 0.05 }}
                            className={`relative flex items-center gap-3 rounded-xl border p-3.5 ${
                              isFinal
                                ? "border-transparent bg-[linear-gradient(135deg,#1D4ED8_0%,#0F766E_100%)] text-white shadow-sm"
                                : "border-[#E1E9F5] bg-white text-[#0F172A] dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                            }`}
                          >
                            <span
                              className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white ${
                                isFinal
                                  ? "bg-[#0B2545]"
                                  : idx % 2 === 0
                                    ? "bg-[#1D4ED8]"
                                    : "bg-[#0F766E]"
                              }`}
                            >
                              <MedisysIcon name={step.icon} size={18} />
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`text-[10px] font-bold ${
                                  isFinal ? "text-teal-100" : "text-[#0F766E] dark:text-teal-300"
                                }`}
                              >
                                0{idx + 1}
                              </div>
                              <div className="truncate font-display text-[12px] font-extrabold">
                                {step.label}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E1E9F5] pt-4 dark:border-slate-800">
                      {diagnosticsData.footerTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E1E9F5] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#475569] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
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
                transition={{ duration: 0.26 }}
              >
                <div className="grid grid-cols-3 gap-5">
                  {traceabilityData.columns.map((col, colIdx) => {
                    const accent =
                      colIdx === 0
                        ? "#1D4ED8"
                        : colIdx === 1
                          ? "#0F766E"
                          : "#0B2545";
                    return (
                      <div
                        key={col.num}
                        className="relative flex flex-col overflow-hidden rounded-2xl border border-[#E1E9F5] bg-white dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="relative h-[88px] overflow-hidden p-4 text-white">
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
                              background: `linear-gradient(110deg, ${accent}ee 0%, ${accent}cc 65%, ${accent}88 100%)`,
                            }}
                          />
                          <div className="relative z-10 flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/20">
                              <MedisysIcon name={col.icon} size={20} />
                            </span>
                            <div>
                              <div className="font-display text-[17px] font-extrabold leading-tight">
                                {col.title}
                              </div>
                              <div className="text-[11.5px] text-white/85">
                                {col.subtitle}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 divide-y divide-[#E1E9F5] px-4 py-1 dark:divide-slate-800">
                          {col.rows.map((row) => (
                            <div
                              key={row.title}
                              className="flex items-start gap-3 py-3"
                            >
                              <span
                                className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white ${
                                  row.advanced ? "bg-[#0F766E]" : "bg-[#1D4ED8]"
                                }`}
                              >
                                <MedisysIcon name={row.icon} size={15} />
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                                    {row.title}
                                  </span>
                                  {row.advanced && (
                                    <span className="rounded bg-[#EAF8F7] px-1.5 py-0.5 text-[9.5px] font-bold text-[#0F766E] dark:bg-teal-950 dark:text-teal-300">
                                      Optional
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11.5px] text-[#64748B] dark:text-slate-400">
                                  {row.detail}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Compact 5-step process bar */}
                <div className="mt-5 grid grid-cols-5 items-center gap-2 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/75">
                  {traceabilityData.ribbon.map((item, idx) => (
                    <div key={item.num} className="relative flex items-center gap-2.5 pr-4">
                      {idx < traceabilityData.ribbon.length - 1 && (
                        <ChevronRightIcon
                          sx={{ fontSize: 18 }}
                          className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1D4ED8] text-[10.5px] font-extrabold text-white">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                          {item.title}
                        </div>
                        <div className="truncate text-[10.5px] text-[#64748B] dark:text-slate-400">
                          {item.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#475569] dark:text-slate-300">
                  <span>
                    <strong className="text-[#0F172A] dark:text-white">
                      Outcome:
                    </strong>{" "}
                    {traceabilityData.outcomeNote}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#0F766E] dark:text-teal-300">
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
