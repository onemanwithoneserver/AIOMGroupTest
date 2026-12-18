import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIconBadge, MedisysSegmentedTabs } from "../shared";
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

export default function ClinicalWorkflowsTablet() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ClinicalTab>("specialties");

  return (
    <section
      id="medisys-workflows"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <MedicalServicesOutlinedIcon
            sx={{ fontSize: 15, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{specialtiesData.eyebrow}</span>
        </span>
        <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {specialtiesData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {specialtiesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <MedisysSegmentedTabs
            tabs={CLINICAL_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="medisysClinicalTabTablet"
            ariaLabel="Clinical workflow views"
          />
        </div>

        <div className="mt-7">
          <AnimatePresence mode="wait">
            {activeTab === "specialties" && (
              <motion.div
                key="specialties"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {specialtiesData.cards.map((card) => (
                  <div
                    key={card.title}
                    className={`rounded-[14px] p-5 ${
                      card.highlight
                        ? "bg-[linear-gradient(145deg,#0B2545_0%,#123C69_55%,#0F766E_100%)] text-white shadow-md"
                        : "border bg-[var(--surface-solid)] shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)]"
                    }`}
                    style={card.highlight ? undefined : { borderColor: `${card.accent}38` }}
                  >
                    <div className="flex items-center gap-3">
                      <MedisysIconBadge icon={card.icon} color={card.accent} size="sm" />
                      <h3
                        className={`font-display text-[15px] font-bold ${
                          card.highlight ? "text-white" : "text-[#0F172A] dark:text-white"
                        }`}
                      >
                        {card.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-2.5 text-[13px] leading-relaxed ${
                        card.highlight ? "text-sky-100/90" : "text-[#475569] dark:text-slate-300"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "diagnostics" && (
              <motion.div
                key="diagnostics"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-[14px] bg-[var(--bg-subtle)] p-6"
              >
                <img
                  src={assetUrl(diagnosticsData.heroImage)}
                  alt={diagnosticsData.heroAlt}
                  loading="lazy"
                  className="aspect-[16/8] w-full rounded-[10px] object-cover shadow-xs"
                />
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {diagnosticsData.steps.map((step, idx) => (
                    <div
                      key={step.label}
                      className="flex items-center gap-2.5 rounded-[10px] bg-[var(--surface-solid)] p-3 shadow-xs"
                    >
                      <MedisysIconBadge icon={step.icon} color={step.accent} size="sm" />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] font-bold" style={{ color: step.accent }}>
                          0{idx + 1}
                        </div>
                        <div className="truncate font-display text-[12px] font-bold text-[#0F172A] dark:text-white">
                          {step.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "traceability" && (
              <motion.div
                key="traceability"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-3 gap-4"
              >
                {traceabilityData.columns.map((col) => (
                  <div
                    key={col.num}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${col.accent}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <MedisysIconBadge icon={col.icon} color={col.accent} size="sm" />
                      <div>
                        <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                          {col.title}
                        </div>
                        <div className="text-[11px] text-[#64748B] dark:text-slate-400">
                          {col.subtitle}
                        </div>
                      </div>
                    </div>
                    <ul className="mt-3.5 space-y-2 border-t border-[var(--border)] pt-3">
                      {col.rows.map((r) => (
                        <li key={r.title} className="text-[12px]">
                          <div className="font-bold text-[#0F172A] dark:text-white">{r.title}</div>
                          <div className="text-[11px] text-[#64748B] dark:text-slate-400">{r.detail}</div>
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
