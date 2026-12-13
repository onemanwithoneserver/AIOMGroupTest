import { useState } from "react";
import { MedisysIcon } from "../shared";
import {
  diagnosticsData,
  specialtiesData,
  traceabilityData,
} from "./data";

type ClinicalTab = "specialties" | "diagnostics" | "traceability";

export default function ClinicalWorkflowsMobile() {
  const [activeTab, setActiveTab] = useState<ClinicalTab>("specialties");

  return (
    <section
      id="medisys-workflows"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          CLINICAL OPERATIONS
        </div>
        <h2 className="mt-2 font-display text-[26px] font-bold leading-[1.15] text-[#0F172A] dark:text-white">
          Department Workflows,{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">Built to Connect</span>
        </h2>
        <p className="mt-3 text-[14px] leading-relaxed text-[#475569] dark:text-slate-300">
          Explore how clinical teams, diagnostics and inventory work together.
        </p>

        <div className="medisys-pathway-options mt-5" role="group" aria-label="Clinical workflow views">
          {([
            { id: "specialties", label: "Specialties" },
            { id: "diagnostics", label: "Diagnostics" },
            { id: "traceability", label: "Traceability" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              aria-controls="medisys-clinical-content"
              onClick={() => setActiveTab(tab.id)}
              className="medisys-pathway-tab"
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div id="medisys-clinical-content" className="mt-5">
          {activeTab === "specialties" && (
            <div className="space-y-2.5">
              {specialtiesData.cards.map((card) => (
                <div
                  key={card.title}
                  className={`rounded-xl border p-4 ${
                    card.highlight
                      ? "border-transparent bg-[#0B2545] text-white"
                      : "border-[#E1E9F5] bg-[#F7FAFE] dark:border-slate-800 dark:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white ${
                        card.highlight ? "bg-[#0F766E]" : "bg-[#1D4ED8]"
                      }`}
                    >
                      <MedisysIcon name={card.icon} size={16} />
                    </span>
                    <h3 className="font-display text-[14px] font-bold">
                      {card.title}
                    </h3>
                  </div>
                  <p
                    className={`mt-1.5 text-[12px] leading-[1.55] ${
                      card.highlight ? "text-slate-200" : "text-[#475569] dark:text-slate-300"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "diagnostics" && (
            <div className="grid grid-cols-2 gap-2.5">
              {diagnosticsData.steps.map((step, idx) => (
                <div
                  key={step.label}
                  className={`flex items-center gap-2 rounded-xl border p-3 ${
                    step.tone === "teal"
                      ? "border-transparent bg-[#0F766E] text-white"
                      : "border-[#E1E9F5] bg-[#F7FAFE] text-[#0F172A] dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-white ${
                      step.tone === "teal" ? "bg-[#0B2545]" : "bg-[#1D4ED8]"
                    }`}
                  >
                    <MedisysIcon name={step.icon} size={14} />
                  </span>
                  <span className="font-display text-[11px] font-bold">
                    0{idx + 1} · {step.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "traceability" && (
            <div className="space-y-3">
              {traceabilityData.columns.map((col) => (
                <div
                  key={col.num}
                  className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="font-display text-[14.5px] font-bold text-[#1D4ED8] dark:text-sky-300">
                    {col.title} — {col.subtitle}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[12px] text-[#334155] dark:text-slate-300">
                    {col.rows.map((r) => (
                      <li key={r.title}>
                        <strong className="text-[#0F172A] dark:text-white">
                          {r.title}:
                        </strong>{" "}
                        {r.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
