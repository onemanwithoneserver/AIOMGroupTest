import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIconBadge, MedisysSegmentedTabs } from "../shared";
import {
  diagnosticsData,
  specialtiesData,
  traceabilityData,
} from "./data";

type ClinicalTab = "specialties" | "diagnostics" | "traceability";

const CLINICAL_TABS: readonly { id: ClinicalTab; label: string }[] = [
  { id: "specialties", label: "Specialties" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "traceability", label: "Stock & Lab" },
];

export default function ClinicalWorkflowsMobile() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ClinicalTab>("specialties");

  return (
    <section
      id="medisys-workflows"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <MedicalServicesOutlinedIcon
            sx={{ fontSize: 14, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{specialtiesData.eyebrow}</span>
        </span>
        <h2 className="mt-2.5 font-display text-[26px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {specialtiesData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {specialtiesData.titleAccent}
          </span>
        </h2>

        <div className="mt-4">
          <MedisysSegmentedTabs
            tabs={CLINICAL_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="medisysClinicalTabMobile"
            ariaLabel="Clinical workflow views"
            compact
          />
        </div>

        <div className="mt-5">
          <AnimatePresence mode="wait">
            {activeTab === "specialties" && (
              <motion.div
                key="specialties"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                {specialtiesData.cards.map((card) => (
                  <div
                    key={card.title}
                    className={`rounded-[14px] p-4 ${
                      card.highlight
                        ? "bg-[linear-gradient(145deg,#0B2545_0%,#0F766E_100%)] text-white shadow-md"
                        : "border bg-[var(--surface-solid)] shadow-[0_8px_22px_-8px_rgba(15,23,42,0.12)]"
                    }`}
                    style={card.highlight ? undefined : { borderColor: `${card.accent}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <MedisysIconBadge icon={card.icon} color={card.accent} size="sm" />
                      <h3 className={`font-display text-[14.5px] font-bold ${card.highlight ? "text-white" : "text-[#0F172A] dark:text-white"}`}>
                        {card.title}
                      </h3>
                    </div>
                    <p className={`mt-2 text-[12.5px] leading-relaxed ${card.highlight ? "text-sky-100/90" : "text-[#475569] dark:text-slate-300"}`}>
                      {card.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "diagnostics" && (
              <motion.div
                key="diagnostics"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-2 gap-3"
              >
                {diagnosticsData.steps.map((step, idx) => (
                  <div
                    key={step.label}
                    className="rounded-[14px] border border-[#CBD5E1]/70 bg-[var(--surface-solid)] p-3.5 shadow-[0_8px_22px_-8px_rgba(15,23,42,0.1)] dark:border-slate-700/80"
                  >
                    <div className="flex items-center gap-2">
                      <MedisysIconBadge icon={step.icon} color={step.accent} size="sm" />
                      <span className="font-mono text-[10px] font-bold" style={{ color: step.accent }}>
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-2 font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                      {step.label}
                    </div>
                    <p className="mt-1 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "traceability" && (
              <motion.div
                key="traceability"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                {traceabilityData.columns.map((col) => (
                  <div
                    key={col.num}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_8px_22px_-8px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${col.accent}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <MedisysIconBadge icon={col.icon} color={col.accent} size="sm" />
                      <div>
                        <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {col.title}
                        </div>
                        <div className="text-[11px] text-[#64748B] dark:text-slate-400">
                          {col.subtitle}
                        </div>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-2 border-t border-[var(--border)] pt-2.5">
                      {col.rows.map((r) => (
                        <li key={r.title} className="text-[12px]">
                          <strong className="text-[#0F172A] dark:text-white">{r.title}:</strong>{" "}
                          <span className="text-[#475569] dark:text-slate-300">{r.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
