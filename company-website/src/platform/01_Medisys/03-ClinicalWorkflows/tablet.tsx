import { useState } from "react";
import { assetUrl } from "../../../components/data/siteData";
import { MedisysIcon } from "../shared";
import {
  diagnosticsData,
  specialtiesData,
  traceabilityData,
} from "./data";

type ClinicalTab = "specialties" | "diagnostics" | "traceability";

export default function ClinicalWorkflowsTablet() {
  const [activeTab, setActiveTab] = useState<ClinicalTab>("specialties");

  return (
    <section
      id="medisys-workflows"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          CLINICAL OPERATIONS
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          Department Workflows,{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">Built to Connect</span>
        </h2>

        <div className="mt-5 flex flex-wrap gap-2">
          {([
            { id: "specialties", label: "Hospital Specialties" },
            { id: "diagnostics", label: "Diagnostics Pipeline" },
            { id: "traceability", label: "Lab, Pharmacy & Inventory" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-bold ${
                activeTab === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-7">
          {activeTab === "specialties" && (
            <div className="grid grid-cols-2 gap-4">
              {specialtiesData.cards.map((card) => (
                <div
                  key={card.title}
                  className={`rounded-2xl border p-5 ${
                    card.highlight
                      ? "border-transparent bg-[#0B2545] text-white"
                      : "border-[#E1E9F5] bg-white dark:border-slate-800 dark:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl text-white ${
                        card.highlight ? "bg-[#0F766E]" : "bg-[#1D4ED8]"
                      }`}
                    >
                      <MedisysIcon name={card.icon} size={18} />
                    </span>
                    <div
                      className={`font-display text-[15px] font-bold ${
                        card.highlight ? "text-white" : "text-[#0F172A] dark:text-white"
                      }`}
                    >
                      {card.title}
                    </div>
                  </div>
                  <p
                    className={`mt-2.5 text-[12.5px] leading-[1.58] ${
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
            <div className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900">
              <img
                src={assetUrl(diagnosticsData.heroImage)}
                alt={diagnosticsData.heroAlt}
                loading="lazy"
                className="aspect-[16/8] w-full rounded-xl object-cover"
              />
              <div className="mt-5 grid grid-cols-3 gap-3">
                {diagnosticsData.steps.map((step, idx) => (
                  <div
                    key={step.label}
                    className={`flex items-center gap-2.5 rounded-xl border p-3 ${
                      step.tone === "teal"
                        ? "border-transparent bg-[#0F766E] text-white"
                        : "border-[#E1E9F5] bg-white text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    }`}
                  >
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white ${
                        step.tone === "teal" ? "bg-[#0B2545]" : "bg-[#1D4ED8]"
                      }`}
                    >
                      <MedisysIcon name={step.icon} size={16} />
                    </span>
                    <span className="font-display text-[11.5px] font-extrabold">
                      0{idx + 1} · {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "traceability" && (
            <div className="grid grid-cols-3 gap-4">
              {traceabilityData.columns.map((col) => (
                <div
                  key={col.num}
                  className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="font-display text-[15px] font-extrabold text-[#1D4ED8] dark:text-sky-300">
                    {col.title}
                  </div>
                  <div className="mt-3 space-y-2">
                    {col.rows.map((r) => (
                      <div
                        key={r.title}
                        className="rounded-lg border border-[#E1E9F5] bg-white p-2.5 dark:border-slate-800 dark:bg-slate-800/70"
                      >
                        <div className="font-display text-[12px] font-bold text-[#0F172A] dark:text-white">
                          {r.title}
                        </div>
                        <div className="text-[11px] text-[#64748B] dark:text-slate-400">
                          {r.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
